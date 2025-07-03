import React, { ReactNode } from 'react'
import DashboardNavbar from './components/DashboardNavbar'

const layout = ({ children }: { children: ReactNode }) => {
    return (
        <div>
            <DashboardNavbar />
            {children}
        </div>
    )
}

export default layout