import { Link } from 'react-router'

export default function BrandLogo() {
  return (
    <Link to="/" className="inline-flex items-center gap-3">
      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#4d8dff] to-[#2764f1] shadow-[0_12px_28px_rgba(39,100,241,0.35)]">
        <span className="text-sm text-[#ffae4c]">+</span>
      </span>
      <span className="text-3xl font-black tracking-[-0.04em] text-white sm:text-[2.1rem]">
        TechVault
      </span>
    </Link>
  )
}
