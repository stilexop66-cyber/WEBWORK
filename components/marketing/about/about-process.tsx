export default function AboutProcess() {

    const processes = [
        {
            no: "01/04",
            title: "STRATEGY",
            image: "/about-IMG/process/process-strategy.png",
            text: "At Webworks Studio, strategy is the architectural backbone of every digital transformation. We don't guess; we diagnose. Before a single line of code is written, we dive deep into your business ecosystem to uncover structural friction, map dependencies, and define sharp project goals."
        },

        {
            no: "02/04",
            title: "DESIGN",
            image: "/about-IMG/process/Rectangle 161125166.png",
            text: "At Webworks Studio, the design phase is where pure logic meets meticulous craft. We begin by decoding your complex business challenges and translating strategic operations into an intentional visual system."
        },

        {
            no: "03/04",
            title: "DEVELOPMENT",
            image: "/about-IMG/process/Rectangle 161125166 (1).png",
            text: "At Webworks Studio, the development phase is where strategic blueprints are forged into robust, production-ready reality. We build scalable digital products with clean architecture."
        },

        {
            no: "04/04",
            title: "LAUNCH & MAINTAIN",
            image: "/about-IMG/process/Rectangle 161125166 (2).png",
            text: "At Webworks Studio, deployment and maintenance represent the final transition from creation to continuous evolution. We ensure your digital ecosystem stays optimized and future ready."
        }
    ];


    return (

        <section className="
        w-full 
        bg-[#050505] 
        text-white
        overflow-hidden
        ">



            {/* ================= HEADER ================= */}

            <div className="
            h-screen
            flex
            flex-col
            items-center
            justify-center
            text-center
            px-6
            ">


                <div className="
                flex
                items-center
                gap-4
                mb-8
                ">

                    <span className="
                    h-[2px]
                    w-10
                    bg-[#ccff00]
                    "></span>


                    <span className="
                    text-zinc-300
                    font-jetbrains-mono
                    tracking-[0.2em]
                    text-sm
                    ">

                        [2] HOW WE DO IT

                    </span>


                </div>



                <h2 className="
                font-test-national
                font-black
                uppercase
                text-[3rem]
                sm:text-[5rem]
                lg:text-[6rem]
                leading-none
                tracking-wide
                ">

                    GET TO KNOW OUR
                    <br/>
                    ENTIRE WORK

                </h2>



                <div className="
                bg-[#ccff00]
                text-black
                font-test-national
                font-black
                text-5xl
                lg:text-8xl
                uppercase
                px-8
                py-3
                mt-6
                rotate-[-3deg]
                ">

                    PROCESS

                </div>


            </div>





            {/* ================= STACK CARDS ================= */}


            <div className="
            relative
            h-[400vh]
            ">



                {
                processes.map((item,index)=>(


                    <div
                    key={index}
                    className="
                    sticky
                    top-0
                    h-screen
                    flex
                    items-center
                    justify-center
                    px-6
                    "
                    >



                        <div
                        className="
                        w-full
                        max-w-[1300px]
                        bg-[#13110e]
                        border
                        border-zinc-700/50
                        p-6
                        sm:p-10
                        grid
                        grid-cols-1
                        lg:grid-cols-12
                        gap-10
                        shadow-2xl
                        "
                        >




                            {/* IMAGE */}

                            <div
                            className="
                            lg:col-span-5
                            h-[350px]
                            lg:h-[500px]
                            overflow-hidden
                            "
                            >

                                <img

                                src={item.image}

                                alt={item.title}

                                className="
                                w-full
                                h-full
                                object-cover
                                "

                                />

                            </div>






                            {/* TEXT */}

                            <div
                            className="
                            lg:col-span-7
                            flex
                            flex-col
                            justify-center
                            "
                            >



                                <span
                                className="
                                text-[#ccff00]
                                font-mono
                                tracking-widest
                                mb-5
                                "
                                >

                                    {item.no}

                                </span>





                                <h3
                                className="
                                font-test-national
                                font-black
                                text-[3rem]
                                sm:text-[4rem]
                                lg:text-[5rem]
                                uppercase
                                leading-none
                                mb-8
                                "
                                >

                                    {item.title}


                                </h3>





                                <p
                                className="
                                text-zinc-300
                                text-sm
                                sm:text-lg
                                leading-relaxed
                                "
                                >

                                    {item.text}


                                </p>






                                <div
                                className="
                                flex
                                flex-wrap
                                gap-4
                                mt-10
                                "
                                >

                                    <Tag text="UX AUDIT"/>
                                    <Tag text="DESIGN"/>
                                    <Tag text="DEVELOPMENT"/>


                                </div>



                            </div>





                        </div>




                    </div>



                ))
                }




            </div>




        </section>

    );

}




function Tag({text}:{text:string}){


return (

<span
className="
bg-[#ccff00]
text-black
font-test-national
font-bold
text-sm
px-5
py-2
rounded-full
uppercase
"
>

{text}

</span>

)

}