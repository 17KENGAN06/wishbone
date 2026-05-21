function Products() {
  return /*html*/ `
    <section>
        <div class="bg-[#F7F7F7] lg:px-0 px-5 py-5">
            <div class="max-w-[1200px] mx-auto md:pt-30 md:pb-25 pt-15 md:pb-12.5">
            <h2 class="text-[clamp(28px,3vw,39px)] font-poppins leading-[clamp(32px,3.4vw,42px)] mb-3.75">Featured projects</h2>
            <div class="text-[clamp(16px,1.8vw,24px)] text-[#645C55] font-poppins leading-[clamp(22px,2.2vw,30px)] mb-10.5">Some of the latest and greatest projects from us<br> here at Wishbone+Partners.</div>
            <div class="flex gap-4.5 mb-10 md:flex-row flex-col">
                <div class="bg-[url('src/assets/products/01.jpg')] bg-center bg-cover md:h-[456px] h-[250px] md:w-1/3 w-full"></div>
                <div class="bg-[url('src/assets/products/02.jpg')] bg-center bg-cover md:h-[456px] h-[250px] md:w-1/3 w-full p-10 flex flex-col justify-between">
                    <div>
                        <div class="text-[clamp(11px,0.9vw,14px)] text-[#645C55] font-poppins uppercase leading-[clamp(14px,1.2vw,20px)] tracking-[clamp(1px,0.15vw,2px)]">New York</div>
                        <div class="text-[clamp(16px,1.7vw,23px)] text-secondary font-poppins leading-[clamp(22px,2vw,30px)]">Big Road Brewery</div>
                    </div>
                    <a href="#" class="text-[clamp(13px,1vw,16px)] text-white font-poppins leading-[clamp(18px,1.5vw,24px)] tracking-[clamp(0.2px,0.05vw,0.4px)] bg-[#1B1A1A] self-start rounded-[14px] py-3 px-5">Read more</a>
                </div>
                <div class="bg-[url('src/assets/products/03.jpg')] bg-center bg-cover md:h-[456px] h-[250px] md:w-1/3 w-full"></div>
            </div>
            <a href="#" class="text-[clamp(13px,1vw,16px)] text-center font-poppins block leading-[clamp(18px,1.5vw,24px)] tracking-[clamp(0.2px,0.05vw,0.4px)]">View all projects</a>
        </div>
        </div>
    </section>
  `;
}

export default Products;
