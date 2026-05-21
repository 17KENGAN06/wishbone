function Footer() {
  return /* html */ `
   <section>
      <div class="flex max-w-[1440px] mx-auto lg:flex-row flex-col">
        <div class="bg-primary lg:w-1/2 md:py-25 py-5 md:px-25 px-5 w-full">
          <div class="text-[clamp(11px,0.9vw,14px)] text-[#645C55] font-poppins uppercase leading-[clamp(14px,1.2vw,20px)] tracking-[clamp(1px,0.15vw,2px)] mb-5">Wishbone+Partners</div> 
          <h1 class="text-[clamp(33px,4.5vw,64px)] xl:text-[54px] font-poppins leading-[clamp(38px,5vw,70.4px)] mb-5">The home of beautiful architecture.</h1>
          <div class="text-[clamp(14px,1.1vw,16px)] text-secondary font-poppins leading-[clamp(20px,1.7vw,24px)] mb-7.5">We are an architecture firm with a focus on beautiful but functional design. At its heart, we believe design is about usability and accessibility — these are the guiding principles for our work. Read more about our previous projects, our process and our team below.</div>
          <a href="#" class="text-[clamp(13px,1vw,16px)] font-poppins leading-[clamp(18px,1.5vw,24px)] tracking-[clamp(0.2px,0.05vw,0.4px)] py-3 px-5">Read more</a>
        </div>
        <div class="bg-[url('/src/assets/bg/01.jpg')] bg-cover bg-center lg:min-h-[720px] lg:w-1/2 min-h-[400px] w-full"></div>
      </div>
   </section>
  `;
}

export default Footer;
