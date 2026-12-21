import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'


export const Login = () => {
  return (
    <div className="flex">
      <Card>
        <CardHeader>
          <CardTitle>Login</CardTitle>
          <CardDescription>Please enter your credentials to login.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>This is the login card.</p>
        </CardContent>
        <CardFooter className="flex justify-center">
          <Button>Login</Button>
        </CardFooter>
      </Card>
    </div>
  )
}
