let perfumes = [
    {
        perfumeId: "P101",
        perfumeName: "Sauvage",
        brandName: "Dior",
        perfumePrice: 8500,
        fragranceType: "Woody",
        perfumeVolume: 100,
        expiryDate: "2029-06-15",
        perfumeImage: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=500",
        perfumeDescription: "A fresh and bold fragrance.",
        isFavorite: true
    },
    {
        perfumeId: "P102",
        perfumeName: "Black Opium",
        brandName: "Yves Saint Laurent",
        perfumePrice: 9500,
        fragranceType: "Oriental",
        perfumeVolume: 90,
        expiryDate: "2029-08-20",
        perfumeImage: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500",
        perfumeDescription: "A warm fragrance with coffee notes.",
        isFavorite: false
    },
    {
        perfumeId: "P103",
        perfumeName: "La Vie Est Belle",
        brandName: "Lancôme",
        perfumePrice: 7800,
        fragranceType: "Floral",
        perfumeVolume: 100,
        expiryDate: "2029-10-10",
        perfumeImage: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=500",
        perfumeDescription: "A sweet and elegant floral fragrance.",
        isFavorite: true
    },
    {
        perfumeId: "P104",
        perfumeName: "Good Girl",
        brandName: "Carolina Herrera",
        perfumePrice: 10500,
        fragranceType: "Oriental",
        perfumeVolume: 80,
        expiryDate: "2029-12-05",
        perfumeImage: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=500",
        perfumeDescription: "A rich and glamorous fragrance.",
        isFavorite: false
    },
    {
        perfumeId: "P105",
        perfumeName: "Daisy",
        brandName: "Marc Jacobs",
        perfumePrice: 7200,
        fragranceType: "Fresh",
        perfumeVolume: 100,
        expiryDate: "2030-02-15",
        perfumeImage: "https://media.ulta.com/i/ulta/2151611?fmt=auto&h=1080&w=1080",
        perfumeDescription: "A light and playful floral fragrance.",
        isFavorite: true
    }

];
const perfumeForm=document.getElementById('perfumeForm')
const perfumeNameControl=document.getElementById('perfumeName')
const brandNameControl=document.getElementById('brandName')
const perfumePriceControl=document.getElementById('perfumePrice')
const fragranceTypeControl=document.getElementById('fragranceType')
const perfumeVolumeControl=document.getElementById('perfumeVolume')
const expiryDateControl=document.getElementById('expiryDate')
const perfumeImageControl=document.getElementById('perfumeImage')
const perfumeDescriptionControl=document.getElementById('perfumeDescription')
const addBtn=document.getElementById('addBtn')
const updateBtn=document.getElementById('updateBtn')

function onRead(arr) {

    let result = '';

    arr.forEach((ele, i) => {

        result += `
            <div class="col-md-4">
                <div class="perfume-card">

                    <img src="${ele.perfumeImage}" alt="${ele.perfumeName}">

                    <div class="perfume-info">

                        <h5>${ele.perfumeName}</h5>

                        <p>${ele.brandName}</p>

                        <p>${ele.fragranceType} | ${ele.perfumeVolume} ml</p>

                        <h4 class="perfume-price">₹${ele.perfumePrice}</h4>

                        <p>${ele.perfumeDescription}</p>

                        <p>Expiry: ${ele.expiryDate}</p>
                        <div class="perfume-actions">

                            <button class="edit-btn" onclick="onEdit('${ele.perfumeId}')">
                                <i class="fa-solid fa-pen"></i> Edit
                            </button>

                            <button class="delete-btn" onclick="onDelete('${ele.perfumeId}')">
                                <i class="fa-solid fa-trash"></i> Delete
                            </button>

                            <button class="favorite-btn" onclick="onFavorite('${ele.perfumeId}')">
                                <i class="fa-solid fa-heart"></i>
                            </button>

                        </div>

                    </div>

                </div>
            </div>
        `;

    });

    document.getElementById('perfumeContainer').innerHTML = result;

}

onRead(perfumes);