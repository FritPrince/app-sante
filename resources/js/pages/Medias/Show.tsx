import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  AudioWaveform as AudioIcon,
  File as FileIcon, 
  Image as ImageIcon, 
  Video as VideoIcon,
  FileText as FileTextIcon,
  UsersIcon
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface Patient {
    id: number;
    user: {
        name: string;
    };
}

interface Media {
    id: number;
    titre: string;
    type_media: string;
    url: string;
    extension: string;
    taille: number;
    description: string;
    date_pub: string;
    patients: Patient[];
}

interface Props {
    media: Media;
}

const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

const getMediaIcon = (type: string) => {
    switch(type) {
        case 'image': return <ImageIcon className="h-6 w-6 text-blue-500" />;
        case 'video': return <VideoIcon className="h-6 w-6 text-red-500" />;
        case 'audio': return <AudioIcon className="h-6 w-6 text-purple-500" />;
        default: return <FileTextIcon className="h-6 w-6 text-gray-500" />;
    }
};

export default function MediaShow({ media }: Props) {
    return (
        <AppLayout>
            <Head title={`Média - ${media.titre}`} />
            
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">{media.titre}</h1>
                    <div className="flex space-x-2">
                        <Button variant="outline" asChild>
                            <Link href={route('medias.edit', media.id)}>
                                Modifier
                            </Link>
                        </Button>
                        <Button variant="outline" asChild>
                            <Link href={route('medias.index')}>
                                Retour
                            </Link>
                        </Button>
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            {getMediaIcon(media.type_media)}
                            <span>{media.titre}</span>
                            <Badge className="ml-2">
                                {media.type_media === 'image' && 'Image'}
                                {media.type_media === 'video' && 'Vidéo'}
                                {media.type_media === 'audio' && 'Audio'}
                                {media.type_media === 'document' && 'Document'}
                            </Badge>
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-start gap-4">
                            <FileIcon className="h-5 w-5 mt-0.5 text-gray-500" />
                            <div>
                                <h3 className="font-medium">Fichier</h3>
                                <div className="mt-1">
                                    <a 
                                        href={media.url} 
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-blue-500 hover:underline"
                                    >
                                        Télécharger ({media.extension}, {formatFileSize(media.taille)})
                                    </a>
                                </div>
                            </div>
                        </div>

                        {media.description && (
                            <div className="flex items-start gap-4">
                                <FileTextIcon className="h-5 w-5 mt-0.5 text-gray-500" />
                                <div>
                                    <h3 className="font-medium">Description</h3>
                                    <p className="text-sm text-gray-600 whitespace-pre-line">{media.description}</p>
                                </div>
                            </div>
                        )}

                        <div className="flex items-start gap-4">
                            <UsersIcon className="h-5 w-5 mt-0.5 text-gray-500" />
                            <div>
                                <h3 className="font-medium">Patients ayant accès</h3>
                                {media.patients.length > 0 ? (
                                    <div className="flex flex-wrap gap-2 mt-1">
                                        {media.patients.map(patient => (
                                            <Badge key={patient.id} variant="outline">
                                                {patient.user.name}
                                            </Badge>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-sm text-gray-600">Aucun patient spécifique (visible par tous)</p>
                                )}
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <div className="mt-4">
                    {media.type_media === 'image' && (
                        <img 
                            src={media.url} 
                            alt={media.titre}
                            className="max-w-full h-auto rounded-md border"
                        />
                    )}

                    {media.type_media === 'video' && (
                        <video 
                            controls
                            className="w-full rounded-md border"
                        >
                            <source src={media.url} type={`video/${media.extension}`} />
                            Votre navigateur ne supporte pas la lecture de vidéos.
                        </video>
                    )}

                    {media.type_media === 'audio' && (
                        <audio 
                            controls
                            className="w-full mt-4"
                        >
                            <source src={media.url} type={`audio/${media.extension}`} />
                            Votre navigateur ne supporte pas la lecture audio.
                        </audio>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}