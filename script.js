 //  Jelaskan Kodingan ini apa 
//  Ini untuk memastikan bahwa semua elemen HTML ter-load terlebih dahulu sebelum semua script-script ini dijalankan
        document.addEventListener('DOMContentLoaded', function() {
            
            //  Jelaskan Kodingan ini apa 
            //  Ini adalah variabel-variabel yang dibuat diJS. untuk display dan statusImage, cara kerjanya adalah HTML (document) -> mengambil id (getElementById) yang bernama display dan statusImage. Untuk buttons, cara kerjanya HTML -> mengambil semua elemen yang memiliki class btn-clc (di HTML, elemen elemen Button yang ada class btn-clc nya)
            const display = document.getElementById('display');
            const statusImage = document.getElementById('statusImage');
            const buttons = document.querySelectorAll('.btn-calc');

            //  Jelaskan Kodingan ini apa 
            // Ini adalah variabel untuk gambar yang digunakan sebagai placeholder di bagian layar status kalkulator yang nanti akan berubah ubah sesuai dengan input dan output dari kalkulatornya. Dalam kondisi default
            const imgNormal = 'https://placehold.co/400x100/374151/E5E7EB?text=Aqyra+Syadith+Iswara%0A1710624053&font=roboto';
            const imgSuccess = 'https://placehold.co/400x100/16A34A/FFFFFF?text=Sukses!';
            const imgError = 'https://placehold.co/400x100/DC2626/FFFFFF?text=Error!';

            /**
              Jelaskan Kodingan ini apa 
             */
            // Nah ini lanjutan dari variabel img di atas, ini adalah kondisi-kondisi kapan gambar gambar tersebut digunakan, di sini juga ada parameternya yaitu (state) sebagai petunjuk kondisi if else-nya. Cara kerjanya cukup simpel, misalnya kondisi if terpenuhi, maka JS akan mengambil variabel statusImage dengan sumebr gambarnya dari variabel imgSuccess
            function changeImage(state) {
                if (state === 'success') {
                    statusImage.src = imgSuccess;
                    statusImage.alt = "Perhitungan Sukses";
                } else if (state === 'error') {
                    statusImage.src = imgError;
                    statusImage.alt = "Error Perhitungan";
                } else {
                    //  Jelaskan Kodingan ini apa 
                    statusImage.src = imgNormal;
                    statusImage.alt = "Status Kalkulator";
                }
            }

            /**
              Jelaskan Kodingan ini apa 
             */
            // ini adalah fungsi yang fungsinya untuk mengembalikan gambar layar status (yang bisa bertuliskan Kalkulator, Sukses, atau error) kembali menjadi default, yaitu yang bertuliskan "Kalkulator"
            function clearDisplay() {
                display.value = '';
                changeImage('normal'); // Memanggil function untuk merubah gambar
            }

            /**
              Jelaskan Kodingan ini apa 
             */
            // ini adalah fungsi yang fungsinya sebagai penghapus untuk kalkulator kita, ibaratnya sebagai Backspace kalo di kekyboard, cuma hapusnya satu satu (tombol DEL)
            function deleteLastChar() {
                display.value = display.value.slice(0, -1);
            }

            /**
              Jelaskan Kodingan ini apa 
             */
            // Ini adalah fungsi yang fungsinya untuk menambahkan value (tombol-tombol di kalkulator), misalnya kita udh pencet 7, abis itu pencet 8, nanti bakal jadi 78, abis itu pencet tambah, nanti jadi 78+, dst
            function appendToDisplay(value) {
                display.value += value;
            }

            /**
              Jelaskan Kodingan ini apa 
             */
            // Ini adalah fungsi yang menjadi inti dari kalkulator alias sistem untuk menghitungnya.
            function calculateResult() {
                //  Jelaskan Kodingan ini apa 
                // ini adalah kondisi pertama, if, jika kita tidak menginput apa apa dan mencoba menghitungnya maka akan error, akan ada tulisan "Kosong!" di display hitungannya serta gambar di layar status akan berubah menjadi gambar 'Error!'
                if (display.value === '') {
                    changeImage('error');
                    display.value = 'Kosong!';
                    //  Jelaskan Kodingan ini apa 
                    // Ini fungsinya agar display dan layar status akan kembali ke bentuk default seetelah 1,5 detik. lalu 'return' untuk menghentikan operasi dan kembali ke awal (fungsi calculateResult())
                    setTimeout(clearDisplay, 1500);
                    return;
                }

                try {
                    //  Jelaskan Kodingan ini apa 
                    // seperti namanya, try untuk mencoba menjalankan fungsi di bawahnya, di sini ada variabel result yang berisikan fungsi eval
                    let result = eval(display.value
                        .replace(/%/g, '/100') //  Jelaskan Kodingan ini apa 
                        // lanjutan fungsi eval tadi, di sini semua value (g=global) '%' akan diganti menjadi ' /100'  
                    ); 
                    
                    //  Jelaskan Kodingan ini apa 
                    // dalam kondisi if ini, isFinite berfungsi untuk mengecek apakah hasil perhitunganyna merupakan angka yang valid
                    if (isFinite(result)) {
                        display.value = result;
                        changeImage('success'); //  Jelaskan Kodingan ini apa 
                        // jika hasil perhitungannya merupakan angka yang valid, maka layar display akan menjadi Sukses!
                    } else {
                        throw new Error("Hasil tidak valid");
                    }
                    // Sebaliknya, jika hasilnya bukan angka yang valid, maka akan error, error yang terjadi di 'try' akan ditangkan oleh 'catch' dan memberikan hasil error
                } catch (error) {
                    console.error("Error kalkulasi:", error);
                    display.value = 'Error';
                    changeImage('error'); //  Jelaskan Kodingan ini apa 
                    // karena error, maka layar display akan berubah menjadi Error!, dan setelah 1,5 detik layar akan kembali ke kondisi normal
                    setTimeout(clearDisplay, 1500);
                }
            }


            //  Jelaskan Kodingan ini apa
            // Setiap element button akan dipasang addEventListener ketika diklik dan akan mengambil nilai atttribut dari dari "data-value" yang ada di HTML 
            buttons.forEach(button => {
                button.addEventListener('click', () => {
                    const value = button.getAttribute('data-value');

                    //  Jelaskan Kodingan ini apa 
                    // ini adalah switch case, untuk kasus ini switch case digunakan sebagai alternatif dari if-else karena lebih rapi dan juga efektif
                    switch(value) {
                        case 'C':
                            //  Jelaskan Kodingan ini apa 
                            // Ini fungsinya untuk menghapus semua value yang ada di layar display dengan memanggil fungsi clearDisplay()
                            clearDisplay();
                            break;
                        case 'DEL':
                            //  Jelaskan Kodingan ini apa 
                            // kalo ini fungsinya untuk menghapus value yang ada di layar display tapi satu karakter-satu karakter dengan memanggil fungsi deleteLastChar()
                            deleteLastChar();
                            break;
                        case '=':
                            //  Jelaskan Kodingan ini apa 
                            // Kalo ini untuk menghitung value yang sudah diinput dengan memanggil fungsi calculateResult()
                            calculateResult();
                            break;
                        default:
                            //  Jelaskan Kodingan ini apa 
                            // Ini adalah kode kondisional yang dijalankan ketika tidak ada case yang cocok. kondisi if untuk mengecek layar status sedang dalam status Sukses! atau Error!. Jika ya, maka akan meng-clear layar display terlebih dahulu sebelum bisa mulai menambahkan value lagi
                            if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                                clearDisplay();
                            }
                            appendToDisplay(value);
                            break;
                    }
                });
            });

            //  Jelaskan Kodingan ini apa 
            // ini adalah kode yang dijalankan ketika kita menambahkan value menggunakan keyboard fisik kita, bukan tombol yang kita buat lewat kode. Cltohnya jika kita kita memencet tombol enter di keyboard fisik kita, maka itu sama saja dengan memencet tombol "=" di kalkulatornya.
            document.addEventListener('keydown', (e) => {
                const key = e.key;

                if (key >= '0' && key <= '9' || key === '.' || key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
                    if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                        clearDisplay();
                    }
                    appendToDisplay(key);
                    e.preventDefault();
                } else if (key === 'Enter' || key === '=') {
                    calculateResult();
                    e.preventDefault();
                } else if (key === 'Backspace') {
                    deleteLastChar();
                    e.preventDefault();
                } else if (key === 'Escape' || key.toLowerCase() === 'c') {
                    clearDisplay();
                    e.preventDefault();
                }
            });

        });