console.log("Junaid is a brave man")
console.log("Zohaib is a brave man")
setTimeout(() => {
    console.log("I am inside settimeout")
},1000);
setTimeout(() => {
    console.log("I am inside settimeout 2")
},0);
console.log("The end")
const color=() => { console.log("Color")
}
const fn = () => {
    console.log("nothing")
}
const callback=(arg) => {
  console.log(arg)
  fn() ,color()
}


const loadscript=(src,callback) => {
  let sc=document.createElement("script")
  sc.src=src
  sc.onload=callback("juni",fn,color)

  document.head.append(sc)}
  loadscript(" https://cdnjs.cloudflare.com/ajax/libs/prism/9000.0.1/prism.min.js ",callback)