export function LoginIllustration() {
  return (
    <svg className="mv-login-art" viewBox="0 -45 420 285" aria-hidden="true">
      <path d="M70 110h280v30H70z" fill="#a87f48" />

      <g>
        <g transform="rotate(-8 125 145)">
          <path d="M80 82h55l13 13h65v112H80z" fill="#a9c9ef" />
          <path d="M95 111h65M95 123h47" stroke="#719bc9" strokeWidth="4" strokeLinecap="round" />
        </g>
        <g transform="rotate(3 220 145)">
          <path d="M158 72h57l13 13h62v122H158z" fill="#d9e8f9" />
          <path d="M174 101h76M174 113h54" stroke="#a2bad9" strokeWidth="4" strokeLinecap="round" />
        </g>
        <g transform="rotate(9 300 145)">
          <path d="M239 86h48l13 13h47v108H239z" fill="#b7d8cd" />
          <path d="M254 115h67M254 127h43" stroke="#81b3a4" strokeWidth="4" strokeLinecap="round" />
        </g>
      </g>
      <g className="fd">
        <path d="M110 112h70l12 14h120v80H110z" fill="#fff" />
        <path d="M128 142h120M128 158h90" stroke="#9db7e6" strokeWidth="6" strokeLinecap="round" />
      </g>
      <g className="fd mv-email-folder">
        <path d="M92 92h70l12 14h76v100H92z" fill="#fdecc4" />
        <text x="108" y="125" fontSize="12" fontWeight="800" fill="#73521e">
          Email tài khoản
        </text>
        <text x="108" y="142" fontSize="10" fill="#73521e">
          Nhận diện người dùng
        </text>
      </g>
      <g className="fd mv-password-folder">
        <path d="M130 100h70l12 14h116v90H130z" fill="#ffdfe6" />
        <text x="145" y="132" fontSize="12" fontWeight="800" fill="#873d55">
          Mật khẩu
        </text>
        <text x="145" y="149" fontSize="10" fill="#873d55">
          Bảo mật thông tin
        </text>
      </g>
      <path d="M60 140h300l-14 100H74z" fill="#d8b27a" />
      <rect x="162" y="172" width="96" height="36" rx="6" fill="#fff" />
      <text x="210" y="195" textAnchor="middle" fontSize="14" fontWeight="800" fill="#1b2540">
        Đang khóa
      </text>
    </svg>
  );
}
