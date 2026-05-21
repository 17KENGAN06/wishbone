function About() {
  return /*html*/ `
    <section>
        <div class="md:max-w-[768px] w-full mx-auto flex py-25 lg:px-0 px-5">
            <h2 class="w-1/3 text-[clamp(24px,2.5vw,32px)] text-secondary font-poppins leading-[clamp(30px,3vw,38px)]">Our firm</h2>
            <div class="w-2/3">
                <div>
                    <p class="text-[clamp(14px,1.1vw,16px)] text-secondary font-poppins leading-[clamp(20px,1.7vw,24px)] mb-2.5">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique posuere.</p>
                    <p class="text-[clamp(14px,1.1vw,16px)] text-secondary font-poppins leading-[clamp(20px,1.7vw,24px)] mb-2.5">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique posuere.</p>
                    <p class="text-[clamp(14px,1.1vw,16px)] text-secondary font-poppins leading-[clamp(20px,1.7vw,24px)] mb-2.5">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique posuere.</p>
                </div>
                <div class="py-2 flex gap-x-7.5 items-center">
                    <img src="src/assets/team/01.jpg" alt="team" />
                    <div>
                        <div class="text-[clamp(15px,1.2vw,17px)] font-poppins leading-[clamp(22px,1.8vw,26px)]">Stephen Collier</div>
                        <div class="text-[clamp(11px,0.9vw,14px)] text-[#645C55] font-poppins">Senior Partner</div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  `;
}

export default About;
