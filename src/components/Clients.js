function Clients() {
  return /*html*/ `
    <section>
        <div class="max-w-[1440px] mx-auto bg-secondary sm:py-15 sm:px-30 py-10 px-5 flex lg:flex-row lg:gap-x-35 md:gap-x-15 gap-x-0 flex-col gap-y-10">
            <div class="lg:w-1/2 w-full">
                <div class="text-[clamp(11px,0.9vw,14px)] text-[#ECE7E4] font-poppins uppercase leading-[clamp(14px,1.2vw,20px)] tracking-[clamp(1px,0.15vw,2px)]">prior clients</div>
                <h2 class="text-[clamp(24px,2.5vw,32px)] text-white font-poppins leading-[clamp(30px,3vw,38px)] mb-3.5">Happy customers.</h2>
                <p class="text-[clamp(13px,1vw,15px)] text-[#ECE7E4] font-poppins leading-[clamp(20px,1.7vw,24px)]">Morbi neque ex, condimentum dapibus congue et, vulputate ut ligula. Vestibulum sit amet urna turpis. Mauris euismod elit et nisi ultrices, ut faucibus orci tincidunt.</p>
            </div>
            <div class="grid grid-cols-2 gap-4 items-end lg:w-1/2 w-full">
                <img src="src/assets/clients/01.png" alt="our-client" />
                <img src="src/assets/clients/02.png" alt="our-client" />
                <img src="src/assets/clients/03.png" alt="our-client" />
                <img src="src/assets/clients/04.png" alt="our-client" />
            </div>
        </div>
    </section>
  `;
}

export default Clients;
