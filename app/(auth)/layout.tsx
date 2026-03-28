export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-bg flex flex-col items-center justify-center px-md">
      <div className="w-full" style={{ maxWidth: '430px' }}>
        {children}
      </div>
    </div>
  )
}
