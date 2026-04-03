export type Division = {
  id: string;
  name: string;
};

export type District = {
  id: string;
  name: string;
  divisionId: string;
};

export type Upazila = {
  id: string;
  name: string;
  districtId: string;
};

export const divisions: Division[] = [
  { id: "barisal", name: "Barisal" },
  { id: "chittagong", name: "Chittagong" },
  { id: "dhaka", name: "Dhaka" },
  { id: "khulna", name: "Khulna" },
  { id: "mymensingh", name: "Mymensingh" },
  { id: "rajshahi", name: "Rajshahi" },
  { id: "rangpur", name: "Rangpur" },
  { id: "sylhet", name: "Sylhet" },
];

export const districts: District[] = [
  // Barisal
  { id: "barguna", name: "Barguna", divisionId: "barisal" },
  { id: "barisal", name: "Barisal", divisionId: "barisal" },
  { id: "bhola", name: "Bhola", divisionId: "barisal" },
  { id: "jhalokati", name: "Jhalokati", divisionId: "barisal" },
  { id: "patuakhali", name: "Patuakhali", divisionId: "barisal" },
  { id: "pirojpur", name: "Pirojpur", divisionId: "barisal" },
  // Chittagong
  { id: "bandarban", name: "Bandarban", divisionId: "chittagong" },
  { id: "brahmanbaria", name: "Brahmanbaria", divisionId: "chittagong" },
  { id: "chandpur", name: "Chandpur", divisionId: "chittagong" },
  { id: "chittagong", name: "Chittagong", divisionId: "chittagong" },
  { id: "comilla", name: "Comilla", divisionId: "chittagong" },
  { id: "coxsbazar", name: "Cox's Bazar", divisionId: "chittagong" },
  { id: "feni", name: "Feni", divisionId: "chittagong" },
  { id: "khagrachhari", name: "Khagrachhari", divisionId: "chittagong" },
  { id: "lakshmipur", name: "Lakshmipur", divisionId: "chittagong" },
  { id: "noakhali", name: "Noakhali", divisionId: "chittagong" },
  { id: "rangamati", name: "Rangamati", divisionId: "chittagong" },
  // Dhaka
  { id: "dhaka", name: "Dhaka", divisionId: "dhaka" },
  { id: "faridpur", name: "Faridpur", divisionId: "dhaka" },
  { id: "gazipur", name: "Gazipur", divisionId: "dhaka" },
  { id: "gopalganj", name: "Gopalganj", divisionId: "dhaka" },
  { id: "kishoreganj", name: "Kishoreganj", divisionId: "dhaka" },
  { id: "madaripur", name: "Madaripur", divisionId: "dhaka" },
  { id: "manikganj", name: "Manikganj", divisionId: "dhaka" },
  { id: "munshiganj", name: "Munshiganj", divisionId: "dhaka" },
  { id: "narayanganj", name: "Narayanganj", divisionId: "dhaka" },
  { id: "narsingdi", name: "Narsingdi", divisionId: "dhaka" },
  { id: "rajbari", name: "Rajbari", divisionId: "dhaka" },
  { id: "shariatpur", name: "Shariatpur", divisionId: "dhaka" },
  { id: "tangail", name: "Tangail", divisionId: "dhaka" },
  // Khulna
  { id: "bagerhat", name: "Bagerhat", divisionId: "khulna" },
  { id: "chuadanga", name: "Chuadanga", divisionId: "khulna" },
  { id: "jessore", name: "Jessore", divisionId: "khulna" },
  { id: "jhenaidah", name: "Jhenaidah", divisionId: "khulna" },
  { id: "khulna", name: "Khulna", divisionId: "khulna" },
  { id: "kushtia", name: "Kushtia", divisionId: "khulna" },
  { id: "magura", name: "Magura", divisionId: "khulna" },
  { id: "meherpur", name: "Meherpur", divisionId: "khulna" },
  { id: "narail", name: "Narail", divisionId: "khulna" },
  { id: "satkhira", name: "Satkhira", divisionId: "khulna" },
  // Mymensingh
  { id: "jamalpur", name: "Jamalpur", divisionId: "mymensingh" },
  { id: "mymensingh", name: "Mymensingh", divisionId: "mymensingh" },
  { id: "netrokona", name: "Netrokona", divisionId: "mymensingh" },
  { id: "sherpur", name: "Sherpur", divisionId: "mymensingh" },
  // Rajshahi
  { id: "bogra", name: "Bogra", divisionId: "rajshahi" },
  { id: "chapainawabganj", name: "Chapai Nawabganj", divisionId: "rajshahi" },
  { id: "joypurhat", name: "Joypurhat", divisionId: "rajshahi" },
  { id: "naogaon", name: "Naogaon", divisionId: "rajshahi" },
  { id: "natore", name: "Natore", divisionId: "rajshahi" },
  { id: "pabna", name: "Pabna", divisionId: "rajshahi" },
  { id: "rajshahi", name: "Rajshahi", divisionId: "rajshahi" },
  { id: "sirajganj", name: "Sirajganj", divisionId: "rajshahi" },
  // Rangpur
  { id: "dinajpur", name: "Dinajpur", divisionId: "rangpur" },
  { id: "gaibandha", name: "Gaibandha", divisionId: "rangpur" },
  { id: "kurigram", name: "Kurigram", divisionId: "rangpur" },
  { id: "lalmonirhat", name: "Lalmonirhat", divisionId: "rangpur" },
  { id: "nilphamari", name: "Nilphamari", divisionId: "rangpur" },
  { id: "panchagarh", name: "Panchagarh", divisionId: "rangpur" },
  { id: "rangpur", name: "Rangpur", divisionId: "rangpur" },
  { id: "thakurgaon", name: "Thakurgaon", divisionId: "rangpur" },
  // Sylhet
  { id: "habiganj", name: "Habiganj", divisionId: "sylhet" },
  { id: "moulvibazar", name: "Moulvibazar", divisionId: "sylhet" },
  { id: "sunamganj", name: "Sunamganj", divisionId: "sylhet" },
  { id: "sylhet", name: "Sylhet", divisionId: "sylhet" },
];

export const upazilas: Upazila[] = [
  // Dhaka District
  { id: "dhamrai", name: "Dhamrai", districtId: "dhaka" },
  { id: "dohar", name: "Dohar", districtId: "dhaka" },
  { id: "keraniganj", name: "Keraniganj", districtId: "dhaka" },
  { id: "nawabganj", name: "Nawabganj", districtId: "dhaka" },
  { id: "savar", name: "Savar", districtId: "dhaka" },
  { id: "demra", name: "Demra", districtId: "dhaka" },
  { id: "mirpur", name: "Mirpur", districtId: "dhaka" },
  { id: "mohammadpur", name: "Mohammadpur", districtId: "dhaka" },
  { id: "motijheel", name: "Motijheel", districtId: "dhaka" },
  { id: "gulshan", name: "Gulshan", districtId: "dhaka" },
  { id: "banani", name: "Banani", districtId: "dhaka" },
  { id: "uttara", name: "Uttara", districtId: "dhaka" },
  // Chittagong District
  { id: "anwara", name: "Anwara", districtId: "chittagong" },
  { id: "boalkhali", name: "Boalkhali", districtId: "chittagong" },
  { id: "chandanaish", name: "Chandanaish", districtId: "chittagong" },
  { id: "fatikchhari", name: "Fatikchhari", districtId: "chittagong" },
  { id: "hathazari", name: "Hathazari", districtId: "chittagong" },
  { id: "karnaphuli", name: "Karnaphuli", districtId: "chittagong" },
  { id: "lohagara", name: "Lohagara", districtId: "chittagong" },
  { id: "mirsharai", name: "Mirsharai", districtId: "chittagong" },
  { id: "patiya", name: "Patiya", districtId: "chittagong" },
  { id: "rangunia", name: "Rangunia", districtId: "chittagong" },
  { id: "raozan", name: "Raozan", districtId: "chittagong" },
  { id: "sandwip", name: "Sandwip", districtId: "chittagong" },
  { id: "satkania", name: "Satkania", districtId: "chittagong" },
  { id: "sitakunda", name: "Sitakunda", districtId: "chittagong" },
  // Sylhet District
  { id: "balaganj", name: "Balaganj", districtId: "sylhet" },
  { id: "beanibazar", name: "Beanibazar", districtId: "sylhet" },
  { id: "bishwanath", name: "Bishwanath", districtId: "sylhet" },
  { id: "companiganj-syl", name: "Companiganj", districtId: "sylhet" },
  { id: "fenchuganj", name: "Fenchuganj", districtId: "sylhet" },
  { id: "golapganj", name: "Golapganj", districtId: "sylhet" },
  { id: "gowainghat", name: "Gowainghat", districtId: "sylhet" },
  { id: "jaintiapur", name: "Jaintiapur", districtId: "sylhet" },
  { id: "kanaighat", name: "Kanaighat", districtId: "sylhet" },
  { id: "osmani-nagar", name: "Osmani Nagar", districtId: "sylhet" },
  { id: "south-surma", name: "South Surma", districtId: "sylhet" },
  // Gazipur District
  { id: "gazipur-sadar", name: "Gazipur Sadar", districtId: "gazipur" },
  { id: "kaliakair", name: "Kaliakair", districtId: "gazipur" },
  { id: "kaliganj-gaz", name: "Kaliganj", districtId: "gazipur" },
  { id: "kapasia", name: "Kapasia", districtId: "gazipur" },
  { id: "sreepur", name: "Sreepur", districtId: "gazipur" },
  // Cox's Bazar District
  { id: "chakaria", name: "Chakaria", districtId: "coxsbazar" },
  { id: "coxsbazar-sadar", name: "Cox's Bazar Sadar", districtId: "coxsbazar" },
  { id: "kutubdia", name: "Kutubdia", districtId: "coxsbazar" },
  { id: "maheshkhali", name: "Maheshkhali", districtId: "coxsbazar" },
  { id: "pekua", name: "Pekua", districtId: "coxsbazar" },
  { id: "ramu", name: "Ramu", districtId: "coxsbazar" },
  { id: "teknaf", name: "Teknaf", districtId: "coxsbazar" },
  { id: "ukhia", name: "Ukhia", districtId: "coxsbazar" },
  // Rajshahi District
  { id: "bagha", name: "Bagha", districtId: "rajshahi" },
  { id: "bagmara", name: "Bagmara", districtId: "rajshahi" },
  { id: "charghat", name: "Charghat", districtId: "rajshahi" },
  { id: "durgapur-raj", name: "Durgapur", districtId: "rajshahi" },
  { id: "godagari", name: "Godagari", districtId: "rajshahi" },
  { id: "mohanpur", name: "Mohanpur", districtId: "rajshahi" },
  { id: "paba", name: "Paba", districtId: "rajshahi" },
  { id: "puthia", name: "Puthia", districtId: "rajshahi" },
  { id: "tanore", name: "Tanore", districtId: "rajshahi" },
  // Khulna District
  { id: "batiaghata", name: "Batiaghata", districtId: "khulna" },
  { id: "dacope", name: "Dacope", districtId: "khulna" },
  { id: "dumuria", name: "Dumuria", districtId: "khulna" },
  { id: "dighalia", name: "Dighalia", districtId: "khulna" },
  { id: "koyra", name: "Koyra", districtId: "khulna" },
  { id: "paikgachha", name: "Paikgachha", districtId: "khulna" },
  { id: "phultala", name: "Phultala", districtId: "khulna" },
  { id: "rupsa", name: "Rupsa", districtId: "khulna" },
  { id: "terokhada", name: "Terokhada", districtId: "khulna" },
];

export function getDistrictsByDivision(divisionId: string): District[] {
  return districts.filter((d) => d.divisionId === divisionId);
}

export function getUpazilasByDistrict(districtId: string): Upazila[] {
  return upazilas.filter((u) => u.districtId === districtId);
}
