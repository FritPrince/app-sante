import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { 
  AudioWaveform as AudioIcon,
  File as FileIcon, 
  Image as ImageIcon, 
  Video as VideoIcon,
  FileText as FileTextIcon,
  Plus as PlusIcon,
  Eye as EyeIcon,
  Pencil as PencilIcon
} from 'lucide-react';

interface Patient {
    id: number;
    user?: {  // Rend user optionnel
        name: string;
    };
}

interface Media {
    id: number;
    titre: string;
    type_media: string;
    chemin_fichier: string;
    extension: string;
    taille: number;
    description: string;
    date_pub: string;
    patients: Patient[];
    url: string;
}

interface Props {
    medias: {
        data: Media[];
        links: any[];
    };
}

const getMediaIcon = (type: string) => {
    switch(type) {
        case 'image': return <ImageIcon className="h-5 w-5 text-blue-500" />;
        case 'video': return <VideoIcon className="h-5 w-5 text-red-500" />;
        case 'audio': return <AudioIcon className="h-5 w-5 text-purple-500" />;
        default: return <FileTextIcon className="h-5 w-5 text-gray-500" />;
    }
};

const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

export default function MediaIndex({ medias }: Props) {
    return (
        <AppLayout>
            <Head title="Gestion des médias éducatifs" />
            
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Médias éducatifs</h1>
                    <Button asChild>
                        <Link href={route('medias.create')}>
                            <PlusIcon className="h-4 w-4 mr-2" />
                            Ajouter un média
                        </Link>
                    </Button>
                </div>

                <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Titre</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead>Taille</TableHead>
                                <TableHead>Patients associés</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {medias.data.map((media) => (
                                <TableRow key={media.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            {getMediaIcon(media.type_media)}
                                            {media.titre}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge>
                                            {media.type_media === 'image' && 'Image'}
                                            {media.type_media === 'video' && 'Vidéo'}
                                            {media.type_media === 'audio' && 'Audio'}
                                            {media.type_media === 'document' && 'Document'}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>
                                        {formatFileSize(media.taille)}
                                    </TableCell>
                                    <TableCell>
                                        {media.patients.length > 0 
    ? media.patients.map(p => p?.user?.name || 'Patient sans nom').join(', ')
    : 'Aucun'}
                                    </TableCell>
                                    <TableCell className="flex justify-end space-x-2">
                                        <Button variant="outline" size="sm" asChild>
                                            <Link href={route('medias.show', media.id)}>
                                                <EyeIcon className="h-4 w-4" />
                                            </Link>
                                        </Button>
                                        <Button variant="outline" size="sm" asChild>
                                            <Link href={route('medias.edit', media.id)}>
                                                <PencilIcon className="h-4 w-4" />
                                            </Link>
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </div>
        </AppLayout>
    );
}