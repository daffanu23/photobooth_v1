const CONFIG = {
    // Definisi Layout
    layouts: {
        strip: {
            id: 'strip',
            name: 'Photo Strip',
            width: 600,      // Lebar Canvas total
            height: 1800,    // Tinggi Canvas total
            photoCount: 3,   // Butuh 3 kali foto
            // Koordinat dmn foto akan ditempel (x, y, width, height)
            positions: [
                { x: 50, y: 50, w: 500, h: 500 },
                { x: 50, y: 600, w: 500, h: 500 },
                { x: 50, y: 1150, w: 500, h: 500 }
            ]
        },
        grid: {
            id: 'grid',
            name: 'Grid 2x2',
            width: 1200,
            height: 1200,
            photoCount: 4,
            positions: [
                { x: 50, y: 50, w: 525, h: 525 },   // Kiri Atas
                { x: 625, y: 50, w: 525, h: 525 },  // Kanan Atas
                { x: 50, y: 625, w: 525, h: 525 },  // Kiri Bawah
                { x: 625, y: 625, w: 525, h: 525 }  // Kanan Bawah
            ]
        },
        polaroid: {
            id: 'polaroid',
            name: 'Polaroid Single',
            width: 800,
            height: 1000,
            photoCount: 1,
            positions: [
                { x: 50, y: 50, w: 700, h: 700 }
            ]
        }
    },
    
    // Definisi Frame (Gambar Overlay) & Warna
    frames: [
        { name: 'Plain White', type: 'color', value: '#ffffff' },
        { name: 'Plain Black', type: 'color', value: '#000000' },
        { name: 'Pink Pastel', type: 'color', value: '#ffd1dc' },
        // Nanti Anda bisa tambah type: 'image', src: 'path/to/frame.png'
        // { name: 'Under Sea', type: 'image', src: 'assets/frame_sea.png' }
    ]
};