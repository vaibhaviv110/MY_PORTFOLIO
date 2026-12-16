let images = [
    {
        src: "https://meghtour.web-assets.org/cdn-cgi/image/format=auto,width=1366,quality=90,fit=scale-down,slow-connection-quality=45/experiences/nature-wildlife.jpg",
        title: "Nature",
        description: "Beautiful Nature Image"
    },
    {
        src: "https://img.magnific.com/free-photo/beautiful_1203-2633.jpg?semt=ais_hybrid&w=740&q=80",
        title: "Beatch",
        description: "Beautiful Beatch Image"
    },
    {
        src: "https://sunderbannationalpark.com/wp-content/uploads/2026/10/Gir-Forest-National-Park-1.jpg",
        title: "Forest",
        description: "Beautiful Forest Image"
    },
    {
        src: "https://www.tourmyindia.com/blog//wp-content/uploads/2019/02/Grindelwald-landscape-Switzerland.jpg",
        title: "Hills Stations",
        description: "Beautiful Hills Station Image"
    },
    {
        src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBuW9urZim4WhoVDFtQ7vLrBkvIzfgtvqWGHaqAZRZXTN_dsn4YNscWFs&s=10",
        title: "Birds",
        description: "Beautiful Birds Images"
    },
    {
        src: "https://ichef.bbci.co.uk/ace/standard/976/cpsprodpb/12C7A/production/_119322967_e3f854db-d237-4839-a25e-50f5d46d7ff0.jpg",
        title: "Panda",
        description: "Beautiful Panda's Images"
    },


]

let index = 0;

function imageshow() {
    document.getElementById("sliderImage").src = images[index].src;
    document.getElementById("imageTitle").innerText = images[index].title;
    document.getElementById("imageDescription").innerText = images[index].description;
}


function previousImage() {
    index--;
    if (index < 0) {
        index = images.length-1;
    }
    imageshow();
}

function nextImage() {
    index++;
    if (index >= images.length) {
        index = 0;
    }
    imageshow();
}