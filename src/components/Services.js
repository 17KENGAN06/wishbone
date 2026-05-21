function Services() {
  return /*html*/ `
    <section>
        <div class="max-w-[1200px] mx-auto lg:py-25 py-10 lg:px-0 px-5">
            <div class="text-[clamp(11px,0.9vw,14px)] text-[#645C55] text-center font-poppins leading-[clamp(14px,1.2vw,20px)] tracking-[clamp(1px,0.15vw,2px)] mb-3">Our process</div>
            <h2 class="text-[clamp(28px,3vw,39px)] text-center font-poppins leading-[clamp(32px,3.4vw,42px)] mb-12">How we do what we do.</h2>
            <div class="flex sm:flex-row flex-col gap-x-12.5">
                <div class="flex flex-col items-center sm:w-1/3 w-full">
                    <img src="src/assets/services/01.png" alt="services" class="md:w-[117px] w-[82px] md:h-[102px] h-[72px] mb-4" />
                    <div class="text-[clamp(15px,1.3vw,18px)] text-secondary font-poppins leading-[clamp(22px,2vw,26px)] mb-2.5">Sketching</div>
                    <p class="text-[clamp(13px,1vw,15px)] text-[#645C55] text-center font-poppins leading-[clamp(20px,2vw,26px)] mb-2.5">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla ut tristique libero. Nulla luctus sapien ac arcu tempor, vitae tempor leo iaculis.</p>
                </div>
                <div class="flex flex-col items-center sm:w-1/3 w-full">
                    <img src="src/assets/services/02.png" alt="services" class="md:w-[117px] w-[82px] md:h-[102px] h-[72px] mb-4" />
                    <div class="text-[clamp(15px,1.3vw,18px)] text-secondary font-poppins leading-[clamp(22px,2vw,26px)] mb-2.5">Finalizing</div>
                    <p class="text-[clamp(13px,1vw,15px)] text-[#645C55] text-center font-poppins leading-[clamp(20px,2vw,26px)] mb-2.5">Adipiscing elit. Nulla ut tristique libero. Nulla vitae tempor leo iaculis luctus sapien ac arcu tempor, vitae.</p>
                </div>
                <div class="flex flex-col items-center sm:w-1/3 w-full">
                    <img src="src/assets/services/03.png" alt="services" class="md:w-[117px] w-[82px] md:h-[102px] h-[72px] mb-4" />
                    <div class="text-[clamp(15px,1.3vw,18px)] text-secondary font-poppins leading-[clamp(22px,2vw,26px)] mb-2.5">Building</div>
                    <p class="text-[clamp(13px,1vw,15px)] text-[#645C55] text-center font-poppins leading-[clamp(20px,2vw,26px)] mb-2.5">Nulla ut tristique libero. Lorem ipsum ut tristique libero. Nulla luctus sapien ac arcu tempor, vitae lorem ipsum dolor leo iaculis.</p>
                </div>
            </div>
        </div>
    </section>
  `;
}

export default Services;
