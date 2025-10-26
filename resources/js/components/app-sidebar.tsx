import { motion } from 'framer-motion';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { type NavItem } from '@/types';
import { Link } from '@inertiajs/react';
import { 
  BookOpen, 
  Folder, 
  LayoutGrid,
  Users,
  FileText,
  Calendar,
  ClipboardList,
  Pill,
  Activity,
  CreditCard,
  Home,
  UserCog,
  Clock,
  Settings,
  HeartPulse,
  WatchIcon,
  DatabaseIcon,
  Heart,
  House,
  GraduationCap,
  Video,
  User2Icon,
  Users2Icon
} from 'lucide-react';

const mainNavItems: NavItem[] = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: LayoutGrid,
    color: 'text-blue-500'
  },
  {
    title: 'Patients',
    href: '/patients',
    icon: Users,
    color: 'text-emerald-500'
  },
  {
    title: 'Bracelet',
    href: '/bracelets',
    icon: WatchIcon,
    color: 'text-violet-500'
  },
  {
    title: 'Donnees-physiologiques',
    href: '/donnees-physiologiques',
    icon: DatabaseIcon,
    color: 'text-rose-500'
  },
  {
    title: 'Traitements',
    href: '/traitements',
    icon: Heart,
    color: 'text-amber-500'
  },
  {
    title: 'Hopitals',
    href: '/hopitals',
    icon: House,
    color: 'text-indigo-500'
  },
  {
    title: 'Professionnels',
    href: '/professionnels',
    icon: GraduationCap,
    color: 'text-cyan-500'
  },
  {
    title: 'Rendez-vous',
    href: '/rendez-vous',
    icon: Users2Icon,
    color: 'text-lime-500'
  },
  {
    title: 'Media',
    href: '/medias',
    icon: Video,
    color: 'text-orange-500'
  },
];

const footerNavItems: NavItem[] = [
  {
    title: 'Repository',
    href: 'https://github.com/laravel/react-starter-kit',
    icon: Folder,
    color: 'text-gray-400'
  },
  {
    title: 'Documentation',
    href: 'https://laravel.com/docs/starter-kits',
    icon: BookOpen,
    color: 'text-gray-400'
  },
];

const HeartBeatLogo = () => (
  <motion.div
    initial={{ scale: 1 }}
    animate={{
      scale: [1, 1.1, 1],
      rotate: [0, 5, -5, 0]
    }}
    transition={{
      duration: 2,
      ease: "easeInOut",
      repeat: Infinity,
      repeatType: "reverse"
    }}
    className="relative"
  >
    <motion.div
      className="absolute inset-0 bg-red-500 rounded-full opacity-20"
      animate={{
        scale: [1, 1.5, 1.8],
        opacity: [0.2, 0.1, 0]
      }}
      transition={{
        duration: 2,
        ease: "easeOut",
        repeat: Infinity,
        repeatType: "loop"
      }}
    />
    <HeartPulse className="h-8 w-8 text-red-500" strokeWidth={2.5} />
  </motion.div>
);

const PulseShieldLogo = () => (
  <motion.div
    initial={{ scale: 1 }}
    animate={{
      scale: [1, 1.05, 1],
      rotate: [0, 2, -2, 0]
    }}
    transition={{
      duration: 2.5,
      ease: "easeInOut",
      repeat: Infinity,
      repeatType: "reverse"
    }}
    className="relative"
  >
    {/* Bouclier de fond */}
    <svg 
      viewBox="0 0 24 24" 
      className="h-8 w-8 text-blue-500 absolute"
      fill="none" 
      stroke="currentColor"
    >
      <motion.path
        d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.5 }}
      />
    </svg>

    {/* Pouls animé */}
    <motion.div
      className="absolute inset-0 flex items-center justify-center"
      animate={{
        opacity: [0.8, 1, 0.8],
      }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
      }}
    >
      <svg 
        viewBox="0 0 24 24" 
        className="h-5 w-5 text-red-500"
        fill="none" 
        stroke="currentColor"
      >
        <motion.path
          d="M2 12h4l2-3 3 6 2-3h4"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ 
            duration: 1.5,
            repeat: Infinity,
            repeatType: "reverse"
          }}
        />
      </svg>
    </motion.div>
  </motion.div>
);

const HealingHandLogo = () => (
  <motion.div
    whileHover={{ scale: 1.1 }}
    className="relative h-8 w-8"
  >
    {/* Main */}
    <svg 
      viewBox="0 0 24 24" 
      className="absolute text-blue-400"
      fill="none" 
      stroke="currentColor"
    >
      <path
        d="M15 12h.01M12 12h.01M9 12h.01M7.8 12h.01M15 8h.01M12 8h.01M9 8h.01M7.8 8h.01M15 16h.01M12 16h.01M9 16h.01M7.8 16h.01"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
      <path
        d="M2 12v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-7"
        strokeWidth={2}
        strokeLinecap="round"
      />
    </svg>

    {/* Cœur pulsant */}
    <motion.div
      className="absolute -right-1 -bottom-1"
      animate={{
        scale: [1, 1.2, 1],
        rotate: [0, 10, -10, 0]
      }}
      transition={{
        duration: 1.8,
        repeat: Infinity,
      }}
    >
      <Heart className="h-5 w-5 text-red-500" fill="currentColor" />
    </motion.div>
  </motion.div>
);

export function AppSidebar() {
  return (
    <Sidebar collapsible="icon" variant="inset" className="bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 border-r dark:border-gray-700">
      <SidebarHeader className="px-4 py-6">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild className="hover:bg-transparent">
              <Link href="/dashboard" prefetch className="flex items-center justify-center">
                <div className="flex items-center space-x-3">
                  <HealingHandLogo />
                  <motion.span 
                    className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-500 to-pink-500"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    PoulsConnect
                  </motion.span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent className="px-2">
        <NavMain 
          items={mainNavItems} 
          itemClassName="hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          activeItemClassName="bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
          iconClassName="mr-3 h-5 w-5"
        />
      </SidebarContent>

      <SidebarFooter className="px-2 pb-4">
        <NavFooter 
          items={footerNavItems} 
          className="mt-auto border-t border-gray-100 dark:border-gray-700 pt-4"
          itemClassName="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
          iconClassName="mr-3 h-4 w-4"
        />
        <NavUser className="mt-4" />
      </SidebarFooter>
    </Sidebar>
  );
}