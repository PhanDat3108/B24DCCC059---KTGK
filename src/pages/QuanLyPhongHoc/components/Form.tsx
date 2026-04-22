import React, { useEffect } from 'react';
import { Form, Input, InputNumber, Modal, Select, Row, Col } from 'antd';
import { useModel } from 'umi';
import { QuanLyPhongHoc } from '@/services/QuanLyPhongHoc/typing';

const FormPhongHoc = () => {
    const { visibleForm, setVisibleForm, record, postModel } = useModel('QuanLyPhongHoc.quanlyphonghoc');
    const [form] = Form.useForm();

    useEffect(() => {
        if (visibleForm && record) {
            form.setFieldsValue(record);
        } else {
            form.resetFields();
        }
    }, [visibleForm, record]);

    const onFinish = (values: any) => {
        const submitData = { ...values, _id: record?._id };
        postModel(submitData);
    };

    return (
        <Modal
            visible={visibleForm}
            title={record?._id ? 'Chỉnh sửa phòng học' : 'Thêm mới phòng học'}
            onCancel={() => setVisibleForm(false)}
            onOk={() => form.submit()}
            okText="Lưu lại"
            cancelText="Hủy"
            width={600}
            destroyOnClose
            centered
        >
            <Form form={form} layout="vertical" onFinish={onFinish}>
                <Row gutter={16}>
                    <Col xs={24} md={12}>
                        <Form.Item
                            name="maPhong"
                            label="Mã phòng"
                            rules={[
                                { required: true, message: 'Vui lòng nhập mã phòng!' },
                                { max: 10, message: 'Tối đa 10 ký tự!' }
                            ]}
                        >
                            <Input placeholder="Ví dụ: P101" />
                        </Form.Item>
                    </Col>

                    <Col xs={24} md={12}>
                        <Form.Item
                            name="tenPhong"
                            label="Tên phòng"
                            rules={[
                                { required: true, message: 'Vui lòng nhập tên phòng!' },
                                { max: 50, message: 'Tối đa 50 ký tự!' }
                            ]}
                        >
                            <Input placeholder="Ví dụ: Phòng Lab mạng" />
                        </Form.Item>
                    </Col>
                </Row>

                <Row gutter={16}>
                    <Col xs={24} md={12}>
                        <Form.Item
                            name="loaiPhong"
                            label="Loại phòng"
                            rules={[{ required: true, message: 'Vui lòng chọn loại phòng!' }]}
                        >
                            <Select placeholder="Chọn loại phòng">

                                {Object.values(QuanLyPhongHoc.EnumLoaiPhong).map(val => (
                                    <Select.Option key={val} value={val}>{val}</Select.Option>
                                ))}
                            </Select>
                        </Form.Item>
                    </Col>

                    <Col xs={24} md={12}>
                        <Form.Item
                            name="soChoNgoi"
                            label="Số chỗ ngồi"
                            rules={[
                                { required: true, message: 'Vui lòng nhập số chỗ ngồi!' },
                                () => ({
                                    validator(_, value) {

                                        if (value === undefined || value === null || value === '') return Promise.resolve();
                                        if (isNaN(Number(value))) return Promise.reject(new Error('Định dạng không hợp lệ'));
                                        if (value < 10) return Promise.reject(new Error('Tối thiểu 10 chỗ'));
                                        if (value > 200) return Promise.reject(new Error('Tối đa 200 chỗ'));
                                        return Promise.resolve();
                                    },
                                }),
                            ]}
                        >
                            <InputNumber style={{ width: '100%' }} placeholder="Từ 10 - 200" />
                        </Form.Item>
                    </Col>
                </Row>

                <Form.Item
                    name="nguoiPhuTrach"
                    label="Người phụ trách"
                    rules={[{ required: true, message: 'Vui lòng chọn người phụ trách!' }]}
                >
                    <Select placeholder="Chọn người phụ trách">
                        {QuanLyPhongHoc.DanhSachNguoiPhuTrach.map((nguoi) => (
                            <Select.Option key={nguoi} value={nguoi}>
                                {nguoi}
                            </Select.Option>
                        ))}
                    </Select>
                </Form.Item>
            </Form>
        </Modal>
    );
};

export default FormPhongHoc;