/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ['./index.html', './portfolio-details/*.html'],
    theme: {
        container: {
            center: true,
            padding: '16px',
        },
        extend: {
            colors: {
                primary: '#3954a3', // aksen utama: link, tombol, judul kecil
                secondary: '#5d6494', // teks paragraf/deskripsi (turunan #435287 yang lebih terang)
                dark: '#435287', // judul dan teks gelap, sama dengan warna judul di PPT
                night: '#2f3a6b', // BARU: latar footer
                lavender: '#a4a5d4', // BARU: aksen di latar gelap
                mist: '#b6b6da',
                slate: { // menimpa abu-abu bawaan supaya semua otomatis ikut palet
                    100: '#eef0fa', // latar section dan chip: tint terang dari #b6b6da
                    300: '#b6b6da', // garis chip dan ikon footer
                    500: '#a4a5d4', // teks copyright footer
                    700: '#435287', // garis pemisah footer
                },
            },
            screens: {
                '2xl': '1320px',
            }
        },
    },
    plugins: [],
}