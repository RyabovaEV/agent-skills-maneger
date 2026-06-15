export default function AuthLayout({
  children,
}: {    children: React.ReactNode }) {
  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center p-4">
      <div className="w-full max-w-md card bg-base-200 shadow-xl">
        <div className="card-body">{children}</div>
      </div>
    </div>
  )};
 