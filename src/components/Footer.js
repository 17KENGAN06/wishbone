function Footer() {
  return /*html*/ `
    <section>
      <div class="max-w-[1168px] mx-auto py-15 flex sm:flex-row flex-col sm:gap-y-0 gap-y-5 justify-between lg:px-0 px-5">
        <div>
          <a href="/"><img src="src/assets/logo/logo-footer.svg" alt="logo-footer" class="mb-5" /></a>
          <div class="text-[clamp(11px,0.9vw,14px)] text-[#645C55] font-poppins leading-[clamp(14px,1.2vw,20px)]">Powered by <span>KENGAN</span><br>All rights reserved Wishbone+Partners, Inc. Licensing.</div>
        </div>
        <div class="flex gap-5 items-end">
          <a href="#"><img src="src/assets/social/01.png" alt="twitter" /></a>
          <a href="#"><img src="src/assets/social/02.png" alt="instagram" /></a>
          <a href="#"><img src="src/assets/social/03.png" alt="facebook" /></a>
        </div>
      </div>
    </section>
  `;
}

export default Footer;
