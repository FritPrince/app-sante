import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title="Bienvenue - HealthCare Connect">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=poppins:400,500,600,700|open-sans:400,600" rel="stylesheet" />
            </Head>
            
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6 text-gray-900 dark:from-gray-900 dark:to-gray-800 dark:text-white lg:p-8">
                {/* Header */}
                <header className="mb-8 w-full max-w-6xl mx-auto">
                    <nav className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="bg-blue-600 p-2 rounded-lg">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                                </svg>
                            </div>
                            <span className="text-2xl font-bold text-blue-800 dark:text-blue-400">HealthCare Connect</span>
                        </div>
                        
                        {auth.user ? (
                            <Link
                                href={route('dashboard')}
                                className="rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-medium text-white shadow-md hover:bg-blue-700 transition-colors"
                            >
                                Tableau de bord
                            </Link>
                        ) : (
                            <div className="flex gap-4">
                                <Link
                                    href={route('login')}
                                    className="rounded-lg border border-blue-600 px-6 py-2.5 text-sm font-medium text-blue-600 hover:bg-blue-50 transition-colors dark:border-blue-400 dark:text-blue-400 dark:hover:bg-gray-800"
                                >
                                    Connexion
                                </Link>
                                <Link
                                    href={route('register')}
                                    className="rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-medium text-white shadow-md hover:bg-blue-700 transition-colors"
                                >
                                    Inscription
                                </Link>
                            </div>
                        )}
                    </nav>
                </header>

                {/* Hero Section */}
                <main className="max-w-6xl mx-auto mt-12 lg:mt-20">
                    <div className="flex flex-col lg:flex-row gap-12 items-center">
                        {/* Left Content */}
                        <div className="flex-1 space-y-8">
                            <h1 className="text-4xl lg:text-5xl font-bold leading-tight text-gray-900 dark:text-white">
                                Votre santé connectée, <br />
                                <span className="text-blue-600 dark:text-blue-400">simplifiée</span>
                            </h1>
                            
                            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl">
                                Une plateforme complète pour les patients atteints d'AVC, d'asthme et les professionnels de santé.
                                Surveillance médicale, coordination des soins et bien-être pour tous.
                            </p>
                            
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link
                                    href={auth.user ? route('dashboard') : route('register')}
                                    className="rounded-lg bg-blue-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg hover:bg-blue-700 transition-colors text-center"
                                >
                                    Commencer maintenant
                                </Link>
                                <Link
                                    href="#features"
                                    className="rounded-lg border border-gray-300 px-8 py-3.5 text-base font-semibold text-gray-700 hover:bg-gray-50 transition-colors dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800 text-center"
                                >
                                    En savoir plus
                                </Link>
                            </div>
                        </div>
                        
                        {/* Right Image */}
                        <div className="flex-1">
                            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                                <img 
                                    src="/images/healthcare-hero.jpg" 
                                    alt="Médecin et patient utilisant la plateforme"
                                    className="w-full h-auto object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 to-blue-600/20"></div>
                            </div>
                        </div>
                    </div>
                </main>

                {/* Features Section */}
                <section id="features" className="max-w-6xl mx-auto mt-28 lg:mt-40">
                    <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
                        Nos solutions pour votre santé
                    </h2>
                    
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {/* Feature 1 */}
                        <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow dark:bg-gray-800">
                            <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4 dark:bg-blue-900/30">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">Surveillance médicale</h3>
                            <p className="text-gray-600 dark:text-gray-300">
                                Suivi en temps réel des indicateurs de santé pour les patients AVC et asthmatiques.
                            </p>
                        </div>
                        
                        {/* Feature 2 */}
                        <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow dark:bg-gray-800">
                            <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4 dark:bg-green-900/30">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">Réseau professionnel</h3>
                            <p className="text-gray-600 dark:text-gray-300">
                                Connectez-vous avec des spécialistes AVC, pneumologues et autres professionnels de santé.
                            </p>
                        </div>
                        
                        {/* Feature 3 */}
                        <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow dark:bg-gray-800">
                            <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4 dark:bg-purple-900/30">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-purple-600 dark:text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">Gestion des rendez-vous</h3>
                            <p className="text-gray-600 dark:text-gray-300">
                                Planifiez et gérez facilement vos consultations médicales et suivis.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Testimonials */}
                <section className="max-w-6xl mx-auto mt-28 lg:mt-40">
                    <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
                        Ils nous font confiance
                    </h2>
                    
                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Testimonial 1 */}
                        <div className="bg-white rounded-xl p-6 shadow-lg dark:bg-gray-800">
                            <div className="flex items-center mb-4">
                                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center dark:bg-blue-900/30">
                                    <span className="text-blue-600 font-bold dark:text-blue-400">JP</span>
                                </div>
                                <div className="ml-4">
                                    <h4 className="font-semibold text-gray-900 dark:text-white">Jean P.</h4>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Patient AVC</p>
                                </div>
                            </div>
                            <p className="text-gray-600 dark:text-gray-300 italic">
                                "Grâce à cette plateforme, mon neurologue peut surveiller ma récupération à distance. Cela me rassure énormément."
                            </p>
                        </div>
                        
                        {/* Testimonial 2 */}
                        <div className="bg-white rounded-xl p-6 shadow-lg dark:bg-gray-800">
                            <div className="flex items-center mb-4">
                                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center dark:bg-green-900/30">
                                    <span className="text-green-600 font-bold dark:text-green-400">MD</span>
                                </div>
                                <div className="ml-4">
                                    <h4 className="font-semibold text-gray-900 dark:text-white">Dr. Martin D.</h4>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Cardiologue</p>
                                </div>
                            </div>
                            <p className="text-gray-600 dark:text-gray-300 italic">
                                "Un outil indispensable pour le suivi de mes patients à risque. Les alertes précoces sauvent des vies."
                            </p>
                        </div>
                        
                        {/* Testimonial 3 */}
                        <div className="bg-white rounded-xl p-6 shadow-lg dark:bg-gray-800">
                            <div className="flex items-center mb-4">
                                <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center dark:bg-purple-900/30">
                                    <span className="text-purple-600 font-bold dark:text-purple-400">AS</span>
                                </div>
                                <div className="ml-4">
                                    <h4 className="font-semibold text-gray-900 dark:text-white">Amélie S.</h4>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Patient asthmatique</p>
                                </div>
                            </div>
                            <p className="text-gray-600 dark:text-gray-300 italic">
                                "Je peux partager mes données respiratoires avec mon pneumologue avant chaque consultation. Tellement pratique !"
                            </p>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="max-w-6xl mx-auto mt-28 lg:mt-40 mb-20">
                    <div className="bg-blue-600 rounded-2xl p-8 md:p-12 text-center text-white">
                        <h2 className="text-2xl md:text-3xl font-bold mb-4">Prêt à prendre votre santé en main ?</h2>
                        <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
                            Rejoignez notre communauté de patients et professionnels engagés pour une meilleure santé.
                        </p>
                        <Link
                            href={auth.user ? route('dashboard') : route('register')}
                            className="inline-block rounded-lg bg-white px-8 py-3.5 text-base font-semibold text-blue-600 shadow-lg hover:bg-gray-100 transition-colors"
                        >
                            {auth.user ? 'Accéder au tableau de bord' : 'Créer un compte gratuitement'}
                        </Link>
                    </div>
                </section>

                {/* Footer */}
                <footer className="max-w-6xl mx-auto border-t border-gray-200 pt-8 pb-12 dark:border-gray-700">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <div className="flex items-center gap-2 mb-6 md:mb-0">
                            <div className="bg-blue-600 p-2 rounded-lg">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                                </svg>
                            </div>
                            <span className="text-xl font-bold text-blue-800 dark:text-blue-400">HealthCare Connect</span>
                        </div>
                        
                        <div className="flex flex-col sm:flex-row gap-6 text-center sm:text-left">
                            <Link href="/about" className="text-gray-600 hover:text-blue-600 transition-colors dark:text-gray-400 dark:hover:text-blue-400">
                                À propos
                            </Link>
                            <Link href="/contact" className="text-gray-600 hover:text-blue-600 transition-colors dark:text-gray-400 dark:hover:text-blue-400">
                                Contact
                            </Link>
                            <Link href="/privacy" className="text-gray-600 hover:text-blue-600 transition-colors dark:text-gray-400 dark:hover:text-blue-400">
                                Confidentialité
                            </Link>
                            <Link href="/terms" className="text-gray-600 hover:text-blue-600 transition-colors dark:text-gray-400 dark:hover:text-blue-400">
                                Conditions
                            </Link>
                        </div>
                    </div>
                    
                    <div className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
                        © {new Date().getFullYear()} HealthCare Connect. Tous droits réservés.
                    </div>
                </footer>
            </div>
        </>
    );
}