import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Building2Icon, MapPinIcon, PhoneIcon, MailIcon } from 'lucide-react';

interface Hopital {
    id: number;
    nom: string;
    adresse: string;
    tel: string;
    email: string;
    image: string | null; // Ajout de l'attribut image
}

interface Props {
    hopital: Hopital;
}

export default function HopitalShow({ hopital }: Props) {
    return (
        <AppLayout>
            <Head title={hopital.nom} />
            
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">{hopital.nom}</h1>
                    <div className="flex space-x-2">
                        <Button variant="outline" asChild>
                            <Link href={route('hopitals.edit', hopital.id)}>
                                Modifier
                            </Link>
                        </Button>
                        <Button variant="outline" asChild>
                            <Link href={route('hopitals.index')}>
                                Retour
                            </Link>
                        </Button>
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Informations de l'hôpital</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-start gap-4">
                            <Building2Icon className="h-5 w-5 mt-0.5 text-gray-500" />
                            <div>
                                <h3 className="font-medium">Nom</h3>
                                <p className="text-sm text-gray-600">{hopital.nom}</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <MapPinIcon className="h-5 w-5 mt-0.5 text-gray-500" />
                            <div>
                                <h3 className="font-medium">Adresse</h3>
                                <p className="text-sm text-gray-600 whitespace-pre-line">{hopital.adresse}</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <PhoneIcon className="h-5 w-5 mt-0.5 text-gray-500" />
                            <div>
                                <h3 className="font-medium">Téléphone</h3>
                                <p className="text-sm text-gray-600">{hopital.tel}</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <MailIcon className="h-5 w-5 mt-0.5 text-gray-500" />
                            <div>
                                <h3 className="font-medium">Email</h3>
                                <p className="text-sm text-gray-600">{hopital.email}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}