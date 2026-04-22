export namespace QuanLyPhongHoc {

    export enum EnumLoaiPhong {
        LY_THUYET = 'Lý thuyết',
        THUC_HANH = 'Thực hành',
        HOI_TRUONG = 'Hội trường',
    }

    export const DanhSachNguoiPhuTrach = [
        'Phan Lê Tiến Đạt',
        'Triệu Tử Long',
        'Gia Cát Lượng',
    ];

    export interface IRecord {
        _id: string;
        maPhong: string;
        tenPhong: string;
        soChoNgoi: number;

        loaiPhong: EnumLoaiPhong | 'Lý thuyết' | 'Thực hành' | 'Hội trường';
        nguoiPhuTrach: string;


        createdAt?: string;
        updatedAt?: string;
    }
}