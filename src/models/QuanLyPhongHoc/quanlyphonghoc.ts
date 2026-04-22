import { useState, useEffect } from 'react';
import { message } from 'antd';
import { QuanLyPhongHoc } from '@/services/QuanLyPhongHoc/typing';

export default () => {
    const [danhSach, setDanhSach] = useState<QuanLyPhongHoc.IRecord[]>([]);
    const [record, setRecord] = useState<QuanLyPhongHoc.IRecord | undefined>(undefined);
    const [visibleForm, setVisibleForm] = useState<boolean>(false);

    const getModel = () => {
        try {
            const data = JSON.parse(localStorage.getItem('PHONG_HOC') || '[]');
            setDanhSach(data);
        } catch (error) {
            setDanhSach([]);
        }
    };

    useEffect(() => {
        getModel();
    }, []);

    const postModel = (values: QuanLyPhongHoc.IRecord) => {
        const currentData = [...danhSach];

        const isDuplicateMa = currentData.some(x => x.maPhong === values.maPhong && x._id !== values._id);
        const isDuplicateTen = currentData.some(x => x.tenPhong === values.tenPhong && x._id !== values._id);

        if (isDuplicateMa) {
            message.error('Mã phòng này đã tồn tại trong hệ thống!');
            return false;
        }
        if (isDuplicateTen) {
            message.error('Tên phòng này đã tồn tại trong hệ thống!');
            return false;
        }

        const now = new Date().toISOString(); // Lấy thời gian chuẩn ISO

        if (values._id) {
            // Sửa
            const index = currentData.findIndex(x => x._id === values._id);
            if (index > -1) {
                currentData[index] = {
                    ...currentData[index],
                    ...values,
                    updatedAt: now, // Cập nhật thời gian sửa
                };
                message.success('Cập nhật thông tin phòng học thành công!');
            }
        } else {
            // Thêm mới
            const newItem: QuanLyPhongHoc.IRecord = {
                ...values,
                _id: Date.now().toString(),
                createdAt: now, // Lưu thời gian tạo
            };
            currentData.unshift(newItem); // Dùng unshift để item mới lên đầu mảng
            message.success('Thêm mới phòng học thành công!');
        }

        localStorage.setItem('PHONG_HOC', JSON.stringify(currentData));
        setVisibleForm(false);
        getModel();
        return true;
    };

    const deleteModel = (id: string) => {
        const item = danhSach.find(x => x._id === id);
        if (item && item.soChoNgoi >= 30) {
            message.error('Lỗi: Chỉ được phép xóa phòng học có dưới 30 chỗ ngồi!');
            return;
        }

        const newData = danhSach.filter(x => x._id !== id);
        localStorage.setItem('PHONG_HOC', JSON.stringify(newData));
        message.success('Đã xóa phòng học thành công!');
        getModel();
    };

    const handleEdit = (val: QuanLyPhongHoc.IRecord) => {
        setRecord(val);
        setVisibleForm(true);
    };

    return {
        danhSach,
        record,
        setRecord,
        visibleForm,
        setVisibleForm,
        getModel,
        postModel,
        deleteModel,
        handleEdit,
    };
};