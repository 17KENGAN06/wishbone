function Team() {
  return /*html*/ `
    <section>
        <div class="max-w-[1168px] mx-auto flex md:flex-row flex-col gap-10 md:py-25 py-15 lg:px-0 px-5">
            <div class="md:w-1/3 w-full">
                <h2 class="text-[clamp(24px,2.5vw,32px)] text-secondary font-poppins leading-[clamp(30px,3vw,38px)] mb-3.5">Meet our team</h2>
                <p class="text-[clamp(13px,1vw,15px)] text-[#645C55] font-poppins leading-[clamp(20px,1.7vw,24px)] mb-7.5">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis.</p>
                <a href="#" class="text-[clamp(13px,1vw,16px)] font-poppins leading-[clamp(18px,1.5vw,24px)] tracking-[clamp(0.2px,0.05vw,0.4px)] py-3 px-5">See team</a>
            </div>
            <div class="md:w-2/3 w-full grid grid-cols-2 gap-10">
                <div class="py-2 flex gap-x-7.5 items-center">
                    <img src="src/assets/team/01.jpg" alt="team" />
                    <div>
                        <div class="text-[clamp(15px,1.2vw,17px)] font-poppins leading-[clamp(22px,1.8vw,26px)]">Stephen Collier</div>
                        <div class="text-[clamp(11px,0.9vw,14px)] text-[#645C55] font-poppins">Senior Partner</div>
                    </div>
                </div>
                <div class="py-2 flex gap-x-7.5 items-center">
                    <img src="src/assets/team/02.jpg" alt="team" />
                    <div>
                        <div class="text-[clamp(15px,1.2vw,17px)] font-poppins leading-[clamp(22px,1.8vw,26px)]">Nolan Peters</div>
                        <div class="text-[clamp(11px,0.9vw,14px)] text-[#645C55] font-poppins">Associate</div>
                    </div>
                </div>
                <div class="py-2 flex gap-x-7.5 items-center">
                    <img src="src/assets/team/03.jpg" alt="team" />
                    <div>
                        <div class="text-[clamp(15px,1.2vw,17px)] font-poppins leading-[clamp(22px,1.8vw,26px)]">Ferris Wonder</div>
                        <div class="text-[clamp(11px,0.9vw,14px)] text-[#645C55] font-poppins">Associate Partner</div>
                    </div>
                </div>
                <div class="py-2 flex gap-x-7.5 items-center">
                    <img src="src/assets/team/04.jpg" alt="team" />
                    <div>
                        <div class="text-[clamp(15px,1.2vw,17px)] font-poppins leading-[clamp(22px,1.8vw,26px)]">Aria Stone</div>
                        <div class="text-[clamp(11px,0.9vw,14px)] text-[#645C55] font-poppins">Senior Partner</div>
                    </div>
                </div>
                <div class="py-2 flex gap-x-7.5 items-center">
                    <img src="src/assets/team/05.jpg" alt="team" />
                    <div>
                        <div class="text-[clamp(15px,1.2vw,17px)] font-poppins leading-[clamp(22px,1.8vw,26px)]">Niko Ferry</div>
                        <div class="text-[clamp(11px,0.9vw,14px)] text-[#645C55] font-poppins">Partner</div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  `;
}

export default Team;
