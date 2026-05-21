function Header() {
  return /* html */ `
    <header class="border-b border-black/5">
      <nav class="py-5 px-5 max-w-[1200px] mx-auto flex justify-between items-center relative">

        <div class="z-50">
          <a href="./">
            <img src="src/assets/logo/logo-header.svg" alt="logo-header" />
          </a>
        </div>

        <!-- Desktop Menu -->
        <div class="hidden lg:block">
          <ul class="flex gap-x-8 items-center">
            <li><a href="#" class="text-[15px] font-poppins leading-[24px]">Projects</a></li>
            <li><a href="#" class="text-[15px] font-poppins leading-[24px]">About</a></li>
            <li><a href="#" class="text-[15px] font-poppins leading-[24px]">News</a></li>
            <li><a href="#" class="text-[15px] font-poppins leading-[24px]">Team</a></li>
            <li><a href="#" class="text-[15px] font-poppins leading-[24px]">Contact</a></li>

            <li>
              <a href="#" class="text-white text-[15px] font-poppins leading-[24px] bg-black py-3 px-5 rounded-[14px] tracking-[0.02px]">
                Get template
              </a>
            </li>
          </ul>
        </div>

        <!-- Burger -->
        <button id="burger-btn" class="flex lg:hidden flex-col gap-y-1.5 z-50">
          <span class="w-7 h-[2px] bg-black transition-all"></span>
          <span class="w-7 h-[2px] bg-black transition-all"></span>
          <span class="w-7 h-[2px] bg-black transition-all"></span>
        </button>

        <!-- Mobile Menu -->
        <div id="mobile-menu" class="fixed inset-0 bg-white flex flex-col items-center justify-center gap-y-8 translate-x-full transition-transform duration-300 lg:hidden">

          <a href="#" class="text-[24px] font-poppins">Projects</a>
          <a href="#" class="text-[24px] font-poppins">About</a>
          <a href="#" class="text-[24px] font-poppins">News</a>
          <a href="#" class="text-[24px] font-poppins">Team</a>
          <a href="#" class="text-[24px] font-poppins">Contact</a>

          <a href="#" class="text-white text-[16px] font-poppins bg-black py-3 px-5 rounded-[14px]">
            Get template
          </a>

        </div>

      </nav>
    </header>
  `;
}

export default Header;
