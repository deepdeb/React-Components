import loginHero from "../assets/images/loginform assets/login-hero.jpg";

const LoginForm = () => {
  return (
    <div className="min-h-screen bg-[#F9F6F7] flex items-center justify-center p-4">
      {/* Main Container */}
      <div className="bg-white rounded-[40px] shadow-sm flex flex-col md:flex-row max-w-5xl w-full overflow-hidden border border-gray-100">
        
        {/* Left Side: Hero Image */}
        <div className="md:w-1/2 p-6 hidden md:block">
          <div className="h-full w-full rounded-4xl overflow-hidden relative">
            <img 
              src={loginHero} 
              alt="Login Hero" 
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="md:w-1/2 w-full p-8 md:p-16 flex flex-col justify-center">
          <header className="mb-10">
            <p className="text-gray-400 text-xs tracking-[0.2em] font-semibold mb-2 uppercase">
              Welcome Back
            </p>
            <h1 className="text-4xl text-[#2D2D2D]">
              Sign in to <br />
              <span className="text-[#E2939F] italic font-normal">your account</span>
            </h1>
          </header>

          <form className="space-y-6">
            {/* Email Field */}
            <div>
              <label className="block text-[10px] font-bold text-gray-400 tracking-widest uppercase mb-1">
                Email Address
              </label>
              <input 
                type="email" 
                className="w-full border-b border-gray-200 py-2 focus:outline-none focus:border-[#E2939F] transition-colors bg-transparent"
              />
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-[10px] font-bold text-gray-400 tracking-widest uppercase mb-1">
                Password
              </label>
              <input 
                type="password" 
                className="w-full border-b border-gray-200 py-2 focus:outline-none focus:border-[#E2939F] transition-colors bg-transparent"
              />
            </div>

            {/* Options */}
            <div className="flex items-center justify-between text-xs text-gray-500">
              <label className="flex items-center cursor-pointer">
                <input type="checkbox" className="mr-2 accent-[#E2939F]" />
                Remember me
              </label>
              <a href="#" className="hover:text-[#E2939F] transition-colors">Forgot password?</a>
            </div>

            {/* Submit Button */}
            <button className="w-full bg-[#E2939F] hover:bg-[#d47f8c] text-white font-bold py-4 rounded-full shadow-lg shadow-pink-100 transition-all uppercase tracking-widest text-xs mt-4">
              Sign In
            </button>
          </form>

          {/* Divider */}
          <div className="relative flex py-8 items-center">
            <div className="grow border-t border-gray-100"></div>
            <span className="shrink mx-4 text-gray-400 text-[10px] uppercase tracking-widest">or</span>
            <div className="grow border-t border-gray-100"></div>
          </div>

          {/* Social Logins */}
          <div className="flex gap-4">
            <button className="flex-1 border border-gray-100 rounded-full py-3 text-[10px] font-bold tracking-widest text-gray-500 hover:bg-gray-50 transition-colors uppercase">
              Google
            </button>
            <button className="flex-1 border border-gray-100 rounded-full py-3 text-[10px] font-bold tracking-widest text-gray-500 hover:bg-gray-50 transition-colors uppercase">
              Apple
            </button>
          </div>

          {/* Footer Link */}
          <p className="mt-10 text-center text-xs text-gray-400">
            Don't have an account? <a href="#" className="text-[#E2939F] font-semibold hover:underline">Create one</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;