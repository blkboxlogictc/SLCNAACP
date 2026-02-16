import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-naacp-yellow focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        // NAACP Primary Gold Gradient Button
        primaryGold: "bg-cta-gold-gradient text-naacp-blue font-semibold hover:scale-[1.02] hover:shadow-naacp-glow transform",
        
        // NAACP Primary Blue Button
        primaryBlue: "bg-naacp-blue text-white font-semibold hover:bg-azure hover:shadow-naacp-medium",
        
        // NAACP Yellow Outline Button
        outlineYellow: "border-2 border-naacp-yellow text-naacp-yellow bg-transparent font-semibold hover:bg-naacp-yellow hover:bg-opacity-10 hover:transform hover:-translate-y-0.5",
        
        // Legacy variants for compatibility
        default: "bg-naacp-blue text-white hover:bg-azure",
        destructive: "bg-garnet text-white hover:bg-garnet hover:bg-opacity-90",
        outline: "border border-naacp-blue bg-background text-naacp-blue hover:bg-naacp-blue hover:text-white",
        secondary: "bg-grey text-white hover:bg-grey hover:bg-opacity-80",
        ghost: "text-naacp-blue hover:bg-sky-blue hover:bg-opacity-10",
        link: "text-azure underline-offset-4 hover:underline hover:text-naacp-blue",
      },
      size: {
        default: "h-11 px-6 py-3 text-sm",
        sm: "h-9 px-4 py-2 text-xs rounded-md",
        lg: "h-12 px-8 py-4 text-base",
        xl: "h-14 px-10 py-5 text-lg",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
