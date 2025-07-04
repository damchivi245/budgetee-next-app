import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
    DialogOverlay,
} from "@/components/ui/dialog"
import {
    Drawer,
    DrawerContent,
    DrawerHeader,
    DrawerTitle,
    DrawerDescription,
    DrawerFooter,
} from "@/components/ui/drawer"
import { useIsMobile } from "@/hooks/use-mobile"
import { ReactNode } from "react"

interface ResponsiveContentProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    trigger?: ReactNode
    title?: ReactNode
    description?: ReactNode
    footer?: ReactNode
    children: ReactNode
}

const ResponsiveContent = ({
    open,
    onOpenChange,
    trigger,
    title,
    description,
    footer,
    children,
}: ResponsiveContentProps) => {
    const isMobile = useIsMobile()
    const contentClass =
        "max-h-[80vh] overflow-y-auto p-4"
    return (
        <>
            {trigger}
            {isMobile ? (
                <Drawer open={open} onOpenChange={onOpenChange}>
                    <DrawerContent
                        onInteractOutside={(e) => {
                            e.preventDefault()
                        }}
                        className="max-h-[80vh] p-4 flex flex-col"
                    >
                        {(title || description) && (
                            <DrawerHeader>
                                {title && <DrawerTitle>{title}</DrawerTitle>}
                                {description && <DrawerDescription>{description}</DrawerDescription>}
                            </DrawerHeader>
                        )}

                        <div className="flex-1 overflow-y-auto py-4">
                            {children}
                        </div>

                        {footer && <DrawerFooter>{footer}</DrawerFooter>}
                    </DrawerContent>

                </Drawer>
            ) : (
                <Dialog open={open} onOpenChange={onOpenChange}>
                    <DialogOverlay className="fixed inset-0 bg-black/50 backdrop-blur-sm" />
                    <DialogContent
                        className={contentClass}
                        onPointerDownOutside={(e) => e.preventDefault()}
                        onInteractOutside={(e) => e.preventDefault()}
                    >
                        {(title || description) && (
                            <DialogHeader>
                                {title && <DialogTitle>{title}</DialogTitle>}
                                {description && <DialogDescription>{description}</DialogDescription>}
                            </DialogHeader>
                        )}
                        <div className="py-4">{children}</div>
                        {footer && <DialogFooter>{footer}</DialogFooter>}
                    </DialogContent>
                </Dialog>
            )}
        </>
    )
}

export default ResponsiveContent
