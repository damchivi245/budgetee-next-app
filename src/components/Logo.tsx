import { PiggyBankIcon } from "lucide-react";
import Link from "next/link";

export default function Logo() {
    return (
        <Link href={"/"} className="flex items-center gap-2">
            <PiggyBankIcon className="stroke size-11 stroke-amber-600 stroke-[1.5]" />
            <p className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-yellow-400 bg-clip-text text-transparent leading-tight tracking-tighter">Budgetee</p>
        </Link>
    );
}
