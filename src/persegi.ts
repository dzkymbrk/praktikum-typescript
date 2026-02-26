function hitungLuasPersegi(sisi: number): number {
    return sisi * sisi;
}

function hitungKelilingPersegi(sisi: number): number {
    return 4 * sisi;
}
const sisiPersegi: number = 5;

console.log(`Luas Persegi dengan sisi ${sisiPersegi} adalah: ${hitungLuasPersegi(sisiPersegi)}`);
console.log(`Keliling Persegi dengan sisi ${sisiPersegi} adalah: ${hitungKelilingPersegi(sisiPersegi)}`);
