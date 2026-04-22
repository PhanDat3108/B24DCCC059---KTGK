import React, { useState } from 'react';
import { Button, Card, Popconfirm, Table, Tooltip, Input, Space, Tag } from 'antd';
import { DeleteOutlined, EditOutlined, PlusOutlined, SearchOutlined } from '@ant-design/icons';
import { useModel } from 'umi';
import moment from 'moment';
import FormPhongHoc from './components/Form';
import { ColumnsType } from 'antd/es/table';

const QuanLyPhongHocPage = () => {
    const { danhSach, deleteModel, handleEdit, setVisibleForm, setRecord } = useModel('QuanLyPhongHoc.quanlyphonghoc');
    const [searchText, setSearchText] = useState('');

    const columns: ColumnsType<QuanLyPhongHoc.IRecord> = [
        {
            title: 'Mã phòng',
            dataIndex: 'maPhong',
            width: 100,
        },
        {
            title: 'Tên phòng',
            dataIndex: 'tenPhong',
            width: 180,
        },
        {
            title: 'Số chỗ',
            dataIndex: 'soChoNgoi',
            width: 100,
            align: 'center',
            sorter: (a, b) => a.soChoNgoi - b.soChoNgoi,
        },
        {
            title: 'Loại phòng',
            dataIndex: 'loaiPhong',
            width: 140,
            // Lấy danh sách Enum tự động làm Filter
            filters: Object.values(QuanLyPhongHoc.EnumLoaiPhong).map(val => ({ text: val, value: val })),
            onFilter: (value, record) => record.loaiPhong === value,
            render: (val) => {
                const color = val === QuanLyPhongHoc.EnumLoaiPhong.LY_THUYET ? 'blue'
                    : val === QuanLyPhongHoc.EnumLoaiPhong.THUC_HANH ? 'green'
                        : 'volcano';
                return <Tag color={color}>{val}</Tag>;
            }
        },
        {
            title: 'Người phụ trách',
            dataIndex: 'nguoiPhuTrach',
            width: 180,
            filters: [
                { text: 'Phan Lê Tiến Đạt', value: 'Phan Lê Tiến Đạt' },
                { text: 'Nguyễn Văn A', value: 'Nguyễn Văn A' },
            ],
            onFilter: (value, record) => record.nguoiPhuTrach === value,
        },
        {
            title: 'Ngày tạo',
            dataIndex: 'createdAt',
            width: 140,
            align: 'center',
            render: (val) => val ? moment(val).format('HH:mm DD/MM/YYYY') : '--',
        },
        {
            title: 'Thao tác',
            align: 'center',
            width: 100,
            fixed: 'right',
            render: (_, record) => (
                <Space>
                    <Tooltip title="Chỉnh sửa">
                        <Button onClick={() => handleEdit(record)} type="text" icon={<EditOutlined style={{ color: '#1890ff' }} />} />
                    </Tooltip>
                    <Tooltip title={record.soChoNgoi >= 30 ? "Không thể xóa phòng từ 30 chỗ trở lên" : "Xóa"}>
                        <Popconfirm
                            title="Xóa phòng học"
                            description="Bạn có chắc chắn muốn xóa phòng học này?"
                            onConfirm={() => deleteModel(record._id)}
                            disabled={record.soChoNgoi >= 30}
                            placement="topLeft"
                        >
                            <Button danger type="text" icon={<DeleteOutlined />} disabled={record.soChoNgoi >= 30} />
                        </Popconfirm>
                    </Tooltip>
                </Space>
            ),
        },
    ];

    const filteredData = danhSach.filter((item) => {
        const textSearch = searchText.toLowerCase();
        return (
            item.maPhong.toLowerCase().includes(textSearch) ||
            item.tenPhong.toLowerCase().includes(textSearch)
        );
    });

    return (
        <Card title="Quản lý phòng học">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                <Input
                    placeholder="Tìm kiếm theo mã, tên phòng..."
                    prefix={<SearchOutlined />}
                    style={{ width: 300 }}
                    allowClear
                    onChange={(e) => setSearchText(e.target.value)}
                />
                <Button
                    type="primary"
                    icon={<PlusOutlined />}
                    onClick={() => {
                        setRecord(undefined);
                        setVisibleForm(true);
                    }}
                >
                    Thêm mới
                </Button>
            </div>

            <Table
                columns={columns}
                dataSource={filteredData}
                rowKey="_id"
                pagination={{ pageSize: 10 }}
                bordered
                scroll={{ x: 1000 }} // Giúp bảng responsive không bị vỡ giao diện trên màn nhỏ
            />

            <FormPhongHoc />
        </Card>
    );
};

export default QuanLyPhongHocPage;