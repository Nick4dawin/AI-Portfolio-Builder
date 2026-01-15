import { SignIn } from '@clerk/nextjs'

export default function SignInPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-violet-600/10 via-purple-600/10 to-blue-600/10">
            <SignIn />
        </div>
    )
}
