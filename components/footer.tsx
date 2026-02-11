import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"


export const Footer = () => {
  return (
    <Card className="w-full p-2 bg-gray-200">
  <CardHeader>
    <CardTitle>© 2025 Copyright Aparatus</CardTitle>
  </CardHeader>
  <CardContent>
    <p className="m-0 p-0">Todos os direitos reservados.</p>
  </CardContent>
  
</Card>
  )
}
