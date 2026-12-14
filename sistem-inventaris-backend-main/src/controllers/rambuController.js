// 🚩 PERHATIKAN IMPOR: Tanpa titik dan dengan .js
import { RambuService } from '../services/rambuService.js';

async function handleCreateRambu(req, res) {
    try {
        const rambuData = req.body;

        const newRambu = await RambuService.createRambu(rambuData);

        return res.status(201).json({
            success: true,
            message: 'Inventaris rambu berhasil dibuat.',
            data: newRambu,
        });

    } catch (error) {
        console.error(`[RambuController] Error createRambu:`, error);

        let message = 'Terjadi kesalahan server saat menyimpan data.';
        let statusCode = 500;

        if (error.code === 'P2002') {
            message = 'Data yang Anda masukkan (misalnya Nama) sudah ada.';
            statusCode = 409;
        }

        return res.status(statusCode).json({
            success: false,
            message: message,
        });
    }
}

async function handleGetRambuById(req, res) {
    const { id } = req.params; // 🚩 Mengambil 'id' dari parameter URL

    try {
        const rambu = await RambuService.getRambuById(id);

        if (!rambu) {
            return res.status(404).json({
                success: false,
                message: `Rambu dengan ID ${id} tidak ditemukan.`,
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Detail rambu berhasil diambil.',
            data: rambu,
        });
    } catch (error) {
        console.error(`[RambuController] Error getRambuById:`, error);
        // Jika error database (500)
        return res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan server saat mengambil data.',
        });
    }
}

async function handleUpdateRambu(req, res) {
    const { id } = req.params; // Mengambil ID dari URL
    const updateData = req.body; // Mengambil data yang sudah divalidasi dari Joi

    // Cek apakah body kosong (Joi sudah menghilangkan field tak dikenal, tapi data mungkin kosong)
    if (Object.keys(updateData).length === 0) {
        return res.status(400).json({
            success: false,
            message: 'Body request tidak boleh kosong.',
        });
    }

    try {
        const updatedRambu = await RambuService.updateRambu(id, updateData);

        if (!updatedRambu) {
            // Ditangkap dari P2025 di Service Layer
            return res.status(404).json({
                success: false,
                message: `Rambu dengan ID ${id} tidak ditemukan.`,
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Inventaris rambu berhasil diperbarui.',
            data: updatedRambu,
        });
    } catch (error) {
        console.error(`[RambuController] Error updateRambu:`, error);
        let message = 'Terjadi kesalahan server saat memperbarui data.';
        let statusCode = 500;

        // Penanganan error database unik (P2002)
        if (error.code === 'P2002') {
            message = 'Nama rambu yang Anda masukkan sudah ada.';
            statusCode = 409;
        }

        return res.status(statusCode).json({
            success: false,
            message: message,
        });
    }
}

async function handleDeleteRambu(req, res) {
    const { id } = req.params; // Mengambil ID dari URL

    try {
        const deletedRambu = await RambuService.deleteRambu(id);

        if (!deletedRambu) {
            // Ditangkap dari P2025 di Service Layer
            return res.status(404).json({
                success: false,
                message: `Rambu dengan ID ${id} tidak ditemukan untuk dihapus.`,
            });
        }

        // Mengembalikan status 200 OK dengan pesan sukses
        return res.status(200).json({
            success: true,
            message: 'Inventaris rambu berhasil dihapus.',
            data: deletedRambu, // Mengembalikan data yang dihapus (Opsional, tapi membantu)
        });

        // Atau bisa juga mengembalikan status 204 No Content
        // return res.status(204).end(); 

    } catch (error) {
        console.error(`[RambuController] Error deleteRambu:`, error);
        // Jika error database (500)
        return res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan server saat menghapus data.',
        });
    }
}

async function handleGetRambuOptions(req, res) {
    // Ambil query parameters: signType dan direction
    const { signType, direction } = req.query;

    // Logika penentuan groupBy (Kolom yang akan diambil nilai uniknya)
    let groupBy;
    if (!signType) {
        groupBy = 'signType'; // Level 1
    } else if (!direction) {
        groupBy = 'direction'; // Level 2
    } else {
        groupBy = 'name'; // Level 3
    }

    try {
        // Panggil Service Layer untuk mendapatkan opsi
        const options = await RambuService.getRambuOptions({ signType, direction, groupBy });

        // Respon sudah diformat oleh Service Layer: [{ value: '...', label: '...' }]
        return res.status(200).json({
            success: true,
            message: `Opsi rambu untuk ${groupBy} berhasil diambil.`,
            data: options,
        });

    } catch (error) {
        console.error(`[RambuController] Error handleGetRambuOptions:`, error);
        return res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan server saat mengambil opsi dropdown.',
        });
    }
}

async function handleGetRambuDetail(req, res) {
    const { signType, direction, name } = req.query;

    if (!signType || !direction || !name) {
        return res.status(400).json({
            success: false,
            message: 'Semua filter (signType, direction, name) harus disediakan untuk detail data.',
        });
    }

    try {
        // Panggil Service Layer untuk mendapatkan data detail
        const detailedData = await RambuService.getRambuDetail({ signType, direction, name });

        return res.status(200).json({
            success: true,
            message: 'Data detail rambu berhasil diambil.',
            data: detailedData,
        });

    } catch (error) {
        console.error(`[RambuController] Error handleGetRambuDetail:`, error);
        return res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan server saat mengambil data detail.',
        });
    }
}

async function handleGetAllRambu(req, res) {
    try {
        // Panggil service untuk mengambil semua data
        const rambuList = await RambuService.getAllRambu();

        return res.status(200).json({
            success: true,
            message: 'Daftar seluruh inventaris rambu berhasil diambil.',
            data: rambuList
        });

    } catch (error) {
        console.error(`[RambuController] Error handleGetAllRambu:`, error);
        // Tangani error database (500)
        return res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan server saat mengambil seluruh daftar data.'
        });
    }
}


export const RambuController = {
    handleCreateRambu,
    handleGetRambuById,
    handleUpdateRambu,
    handleGetRambuDetail,
    handleDeleteRambu,
    handleGetRambuOptions,
    handleGetAllRambu
};