// src/app/api/auth/me/route.ts
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
    try {
        // Ambil token dari cookies
        const token = request.cookies.get('token')?.value;

        if (!token) {
            return NextResponse.json(
                { success: false, message: 'Token tidak ditemukan' },
                { status: 401 }
            );
        }

        // Panggil backend API untuk mendapatkan user data
        const backendResponse = await fetch(`${process.env.BACKEND_URL}/api/v1/auth/user/me`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            credentials: 'include'
        });

        if (!backendResponse.ok) {
            // Jika unauthorized, clear cookie
            if (backendResponse.status === 401) {
                const response = NextResponse.json(
                    { success: false, message: 'Token tidak valid' },
                    { status: 401 }
                );
                response.cookies.delete('token');
                return response;
            }

            const errorData = await backendResponse.json();
            return NextResponse.json(
                { success: false, message: errorData.message || 'Gagal mengambil data user' },
                { status: backendResponse.status }
            );
        }

        const userData = await backendResponse.json();

        return NextResponse.json({
            success: true,
            data: userData.data
        });

    } catch (error) {
        console.error('Error fetching user data:', error);
        return NextResponse.json(
            { success: false, message: 'Terjadi kesalahan server' },
            { status: 500 }
        );
    }
}