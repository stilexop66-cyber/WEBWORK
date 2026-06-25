"use client";

import { useEffect, useRef, useState } from "react";


const cards = [
    {
        no:"01",
        title:"PROXIMITY",
        text:"We step into your business ecosystem, diagnose friction points, and engineer seamless digital architecture."
    },
    {
        no:"02",
        title:"RESTRUCTURE",
        text:"We rebuild your systems and remove complexity."
    },
    {
        no:"03",
        title:"ENGINEER",
        text:"We translate strategy into powerful digital products."
    },
    {
        no:"04",
        title:"SCALE",
        text:"We optimize and grow your digital ecosystem."
    }
];



export default function ProcessCards(){

const sectionRef = useRef<HTMLDivElement>(null);

const [active,setActive]=useState(0);



useEffect(()=>{


const handleScroll=()=>{


if(!sectionRef.current) return;


const sectionTop =
sectionRef.current.offsetTop;


const scrollInside =
window.scrollY - sectionTop;



const cardHeight =
window.innerHeight;



const index =
Math.floor(scrollInside / cardHeight);



setActive(
Math.min(index,3)
);



}



window.addEventListener(
"scroll",
handleScroll
);


return()=>window.removeEventListener(
"scroll",
handleScroll
);


},[])



return(


<section
ref={sectionRef}
className="relative h-[400vh] bg-black"
>


<div className="
sticky 
top-0
h-screen
flex
items-center
justify-center
overflow-hidden
">


{
cards.map((card,index)=>(


<div
key={index}

className={`
absolute
w-[85%]
max-w-[1200px]
h-[65vh]
bg-white
text-black
p-10

transition-all
duration-1000

${
active===index
?
"opacity-100 scale-100"
:
"opacity-0 scale-95"
}

`}
>



<div className="text-2xl font-bold">
{card.no}
</div>




{/* TOP SPLIT */}

<h1
className="
font-test-national
font-black
uppercase
text-[7rem]
leading-none
overflow-hidden
"
>


<span

className={`
block
transition-transform
duration-1000

${
active===index
?
"translate-y-0"
:
"-translate-y-full"
}

`}
>


{card.title}


</span>

</h1>





{/* CENTER */}

<p

className={`
text-center
text-xl
my-10

transition-opacity
duration-700

${
active===index
?
"opacity-100"
:
"opacity-0"
}

`}
>

{card.text}

</p>





{/* BOTTOM SPLIT */}

<h1
className="
font-test-national
font-black
uppercase
text-[7rem]
leading-none
overflow-hidden
"
>


<span

className={`
block
transition-transform
duration-1000

${
active===index
?
"translate-y-0"
:
"translate-y-full"
}

`}
>

{card.title}

</span>


</h1>



</div>


))

}



</div>


</section>


)

}