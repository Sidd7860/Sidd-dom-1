var btn = document.querySelector('button')
var main = document.querySelector('main')

var arr = ['Hey! I am Sarthak','Sheryians is Best.','Anubhav is handsome','harsh bhaiya is great.','JS is Love','Keep practicing guys...']

btn.addEventListener('click',function(){    

    var div = document.createElement('div')
    
    div.style.height = '100px'
    div.style.width = '100px'
    div.style.backgroundColor='red'
 div.style.position ='absolute'
    
    var x = Math.random()*100
    var y = Math.random()*100
    var rot = Math.random()*360
    // var scl = Math.random()*3
//     var a = Math.floor(Math.random()*arr.length)
   var c1 = Math.floor(Math.random()*256)
   var c2 = Math.floor(Math.random()*256)
   var c3 = Math.floor(Math.random()*256)

//     h1.innerHTML = arr[a]

//     h1.style.position = 'absolute'
div.style.backgroundColor= `rgb(${c1},${c2},${c3})`
    div.style.left = x+'%'
    div.style.top = y+'%'
    div.style.rotate = rot+'deg'
    // div.style.scale = scl
    

    
    main.appendChild(div)
})