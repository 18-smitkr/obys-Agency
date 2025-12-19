function loaderAnimation() {
  // gsap.from(".line h1", {
//   y: 150,
//   stagger: .2,
//   duration: .8,
//   delay:.4
// })

//Timer 
// var h5timer = document.querySelector("#line1-part1 h5")
// var Stimer = 0
// setInterval(function () {
//   if (Stimer < 100) {
//     h5timer.innerHTML=Stimer++
//   }
//   else {
//     h5timer.innerHTML=Stimer
//   }
// }, 33)
// animation of loader-part
var tl = gsap.timeline()
tl.from(".line h1", {
  y: 150,
  stagger: .25,
  duration: .6,
  delay:.5
})
//animation for both timer and NOW
tl.from("#line1-part1",{
  opacity: 0,
  onStart: function () {
    var h5timer = document.querySelector("#line1-part1 h5")
var Stimer = 0
setInterval(function () {
  if (Stimer < 100) {
    h5timer.innerHTML=Stimer++
  }
  else {
    h5timer.innerHTML=Stimer
  }
}, 33)
  }
})
tl.to(".line h2", {
  animationName: "anime",
  opacity:1
})
tl.to("#loader", {
  opacity: 0,
  duration: 0.2,
  delay:3.5
})
tl.from("#page1", {
  delay: 0.2,
  y: 1200,
  duration:0.5,
  opacity: 0,
  ease:Power4
})
tl.to("#loader", {
  display:"none"
})
  tl.from("#nav", {
  opacity:0
})
tl.from("#hero1 h1,#hero2 h1,#hero3 h2,#hero4 h1", {
  y: 150,
  stagger:.2
})
}
function cursorAnimation() {
  document.addEventListener("mousemove", function (dets) {
  gsap.to("#crsr", {
    left: dets.x,
    top:dets.y
  })
})

Shery.makeMagnet("#nav-part2 h4"/* Element to target.*/);
}
loaderAnimation()
cursorAnimation()