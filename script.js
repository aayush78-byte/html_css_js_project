let pafilters = {
    brightness: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%",
    },
    contrast:  {
        value: 100,
        min: 0,
        max: 200,
        unit: "%",
    },
    exposure:  {
        value: 100,
        min: 0,
        max: 200,
        unit: "%",
    },
    saturation:  {
        value: 100,
        min: 0,
        max: 200,
        unit: "%",
    },
    huerotation:  {
        value: 0,
        min: 0,
        max: 200,
        unit: "deg",
    },
    blur:  {
        value: 0,
        min: 0,
        max: 200,
        unit: "px",
    },
    grayscale:  {
        value: 0,
        min: 0,
        max: 200,
        unit: "%",
    },
    sepia:  {
        value: 0,
        min: 0,
        max: 200,
        unit: "%",
    },
    opacity:  {
        value: 100,
        min: 0,
        max: 200,
        unit: "%",
    },
    invert:  {
        value: 0,
        min: 0,
        max: 100,
        unit: "%",
    }
}

const imagecanvas = document.querySelector("#image-canvas")
const imageinput = document.querySelector("#image-input")
const canvasctx = imagecanvas.getContext("2d")
const file = null
let image = null;
let reset = document.querySelector("#reset-btn")
let downloadbtn = document.querySelector("#Download-btn")
const presetscont = document.querySelector(".presets")

let ppafilters = document.querySelector(".pafilters")

function filterelement(){
    Object.keys(pafilters).forEach((key) =>{
        const filterelement = createfilterElement(key , pafilters[key].unit , pafilters[key].value , pafilters[key].min , pafilters[key].max)
         ppafilters.appendChild(filterelement) 
    })
}

function createfilterElement(name, unit = "%", value, min, max) {
    const div = document.createElement("div")
    div.classList.add("filters")


    const input = document.createElement("input");
    input.type = "range"
    input.min = min
    input.max = max
    input.value = value
    input.id = name

    const p = document.createElement("p")
    p.innerText = name

    div.appendChild(p)
    div.appendChild(input)

    input.addEventListener("input" ,(event) => {
        pafilters[name].value = input.value
        applyFilters();
    })

    return div


}
filterelement();


imageinput.addEventListener("change", (event) =>{
    const file = event.target.files[0];


    const img = new Image();
    img.src = URL.createObjectURL(file)
    image = img;

    const imageplaceholder = document.querySelector(".placeholder")
    imageplaceholder.style.display = "none"

    img.onload =() =>{
        image = img;
        imagecanvas.width = img.width;
        imagecanvas.height = img.height
        canvasctx.drawImage(img,0,0)
    }
})



function applyFilters(){
    canvasctx.clearRect(0,0,imagecanvas.width,imagecanvas.height);
    canvasctx.filter = `
        brightness(${pafilters.brightness.value}${pafilters.brightness.unit})
        contrast(${pafilters.contrast.value}${pafilters.contrast.unit})
        saturate(${pafilters.saturation.value}${pafilters.saturation.unit})
        hue-rotate(${pafilters.huerotation.value}${pafilters.huerotation.unit})
        blur(${pafilters.blur.value}${pafilters.blur.unit})
        grayscale(${pafilters.grayscale.value}${pafilters.grayscale.unit})
        sepia(${pafilters.sepia.value}${pafilters.sepia.unit})
        opacity(${pafilters.opacity.value}${pafilters.opacity.unit})
        invert(${pafilters.invert.value}${pafilters.invert.unit})
`
canvasctx.drawImage(image,0,0)
}

reset.addEventListener("click" ,()=>{
     pafilters = {
        brightness: {
            value: 100,
            min: 0,
            max: 200,
            unit: "%",
        },
        contrast:  {
            value: 100,
            min: 0,
            max: 200,
            unit: "%",
        },
        exposure:  {
            value: 100,
            min: 0,
            max: 200,
            unit: "%",
        },
        saturation:  {
            value: 100,
            min: 0,
            max: 200,
            unit: "%",
        },
        huerotation:  {
            value: 0,
            min: 0,
            max: 200,
            unit: "deg",
        },
        blur:  {
            value: 0,
            min: 0,
            max: 200,
            unit: "px",
        },
        grayscale:  {
            value: 0,
            min: 0,
            max: 200,
            unit: "%",
        },
        sepia:  {
            value: 0,
            min: 0,
            max: 200,
            unit: "%",
        },
        opacity:  {
            value: 100,
            min: 0,
            max: 200,
            unit: "%",
        },
        invert:  {
            value: 0,
            min: 0,
            max: 100,
            unit: "%",
        }
    }
    applyFilters();
    
    ppafilters.innerHTML="";
    filterelement();

})

downloadbtn.addEventListener("click",() =>{
    const link = document.createElement("a");
    link.download ="edited image download";
    link.href = imagecanvas.toDataURL();
    link.click();

})


const filterPresets = {
    original: {
        name: "Original",
        brightness: 100,
        contrast: 100,
        exposure: 100,
        saturation: 100,
        huerotation: 0,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    },
    vintage: {
        name: "Vintage",
        brightness: 110,
        contrast: 90,
        exposure: 105,
        saturation: 85,
        huerotation: 15,
        blur: 0,
        grayscale: 0,
        sepia: 40,
        opacity: 100,
        invert: 0
    },
    blackWhite: {
        name: "Black & White",
        brightness: 95,
        contrast: 120,
        exposure: 100,
        saturation: 0,
        huerotation: 0,
        blur: 0,
        grayscale: 100,
        sepia: 0,
        opacity: 100,
        invert: 0
    },
    highContrast: {
        name: "High Contrast",
        brightness: 100,
        contrast: 150,
        exposure: 110,
        saturation: 120,
        huerotation: 0,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    },
    dreamy: {
        name: "Dreamy",
        brightness: 115,
        contrast: 85,
        exposure: 105,
        saturation: 70,
        huerotation: 180,
        blur: 2,
        grayscale: 0,
        sepia: 15,
        opacity: 95,
        invert: 0
    },
    cinematic: {
        name: "Cinematic",
        brightness: 90,
        contrast: 110,
        exposure: 95,
        saturation: 80,
        huerotation: 5,
        blur: 0,
        grayscale: 0,
        sepia: 25,
        opacity: 100,
        invert: 0
    },
    noir: {
        name: "Noir",
        brightness: 85,
        contrast: 130,
        exposure: 90,
        saturation: 0,
        huerotation: 0,
        blur: 1,
        grayscale: 100,
        sepia: 10,
        opacity: 100,
        invert: 0
    },
    sunny: {
        name: "Sunny",
        brightness: 120,
        contrast: 110,
        exposure: 115,
        saturation: 140,
        huerotation: 10,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    },
    coolBlue: {
        name: "Cool Blue",
        brightness: 100,
        contrast: 100,
        exposure: 100,
        saturation: 90,
        huerotation: 200,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    },
    warm: {
        name: "Warm",
        brightness: 105,
        contrast: 95,
        exposure: 100,
        saturation: 120,
        huerotation: 40,
        blur: 0,
        grayscale: 0,
        sepia: 30,
        opacity: 100,
        invert: 0
    },
    surreal: {
        name: "Surreal",
        brightness: 130,
        contrast: 80,
        exposure: 120,
        saturation: 150,
        huerotation: 120,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    },
    faded: {
        name: "Faded",
        brightness: 115,
        contrast: 70,
        exposure: 100,
        saturation: 60,
        huerotation: 0,
        blur: 0,
        grayscale: 0,
        sepia: 20,
        opacity: 90,
        invert: 0
    },
    inverted: {
        name: "Inverted",
        brightness: 100,
        contrast: 100,
        exposure: 100,
        saturation: 100,
        huerotation: 0,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 100
    },
    posterize: {
        name: "Posterize",
        brightness: 120,
        contrast: 180,
        exposure: 110,
        saturation: 200,
        huerotation: 0,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    },
    darkMood: {
        name: "Dark Mood",
        brightness: 70,
        contrast: 110,
        exposure: 80,
        saturation: 40,
        huerotation: 220,
        blur: 0,
        grayscale: 20,
        sepia: 15,
        opacity: 100,
        invert: 0
    }
};

Object.keys(filterPresets).forEach(presetName =>{
    const presetbtn = document.createElement("button");
    presetbtn.classList.add("btn");
    presetbtn.innerText = presetName
    presetscont.appendChild(presetbtn);

    presetbtn.addEventListener("click",()=>{
        const presets = filterPresets[presetName];
        Object.keys(pafilters).forEach((filtername)=>{
                pafilters[filtername].value = presets[filtername];
        })
        applyFilters();

    })
})




