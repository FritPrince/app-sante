import { Head, Link, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { FileInput } from '@/components/ui/file-input';
import { Checkbox } from '@/components/ui/checkbox';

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
    description: string;
    patients: Patient[];
}

interface Props {
    media: Media;
    patients: Patient[];
}

export default function MediaEdit({ media, patients }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        titre: media.titre,
        type_media: media.type_media,
        fichier: null as File | null,
        description: media.description,
        patients: media.patients.map(p => p.id)
    });

    const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    put(route('medias.update', media.id), {
        data: {
            ...data,
            // Convert array to format Laravel expects
            patients: data.patients
        },
        // Force FormData only if file is present
        forceFormData: !!data.fichier,
    });
};

    return (
        <AppLayout>
            <Head title={`Modifier ${media.titre}`} />
            
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Modifier {media.titre}</h1>
                    <Button variant="outline" asChild>
                        <Link href={route('medias.index')}>Retour</Link>
                    </Button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="titre">Titre</Label>
                            <Input
                                id="titre"
                                value={data.titre}
                                onChange={(e) => setData('titre', e.target.value)}
                                required
                            />
                            {errors.titre && <p className="text-sm text-red-500">{errors.titre}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="type_media">Type de média</Label>
                            <Select
                                value={data.type_media}
                                onValueChange={(value) => setData('type_media', value)}
                                required
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Type de média" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="image">Image</SelectItem>
                                    <SelectItem value="video">Vidéo</SelectItem>
                                    <SelectItem value="audio">Audio</SelectItem>
                                    <SelectItem value="document">Document</SelectItem>
                                </SelectContent>
                            </Select>
                            {errors.type_media && <p className="text-sm text-red-500">{errors.type_media}</p>}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="fichier">Nouveau fichier (laisser vide pour ne pas changer)</Label>
                        <FileInput
                            id="fichier"
                            onChange={(files) => setData('fichier', files[0])}
                            accept={
                                data.type_media === 'image' ? 'image/*' :
                                data.type_media === 'video' ? 'video/*' :
                                data.type_media === 'audio' ? 'audio/*' : '*'
                            }
                        />
                        {errors.fichier && <p className="text-sm text-red-500">{errors.fichier}</p>}
                        <p className="text-sm text-muted-foreground">
                            Fichier actuel: <a href={media.url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">Voir</a>
                        </p>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea
                            id="description"
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
                        />
                        {errors.description && <p className="text-sm text-red-500">{errors.description}</p>}
                    </div>

                    <div className="space-y-2">
                        <Label>Patients ayant accès</Label>
                        <div className="grid grid-cols-2 gap-4">
                            {patients.map((patient) => (
                                <div key={patient.id} className="flex items-center space-x-2">
                                    <Checkbox
                                        id={`patient-${patient.id}`}
                                        checked={data.patients.includes(patient.id)}
                                        onCheckedChange={(checked) => {
                                            if (checked) {
                                                setData('patients', [...data.patients, patient.id]);
                                            } else {
                                                setData('patients', data.patients.filter(id => id !== patient.id));
                                            }
                                        }}
                                    />
                                    <Label htmlFor={`patient-${patient.id}`}>
                                        {patient.user.name}
                                    </Label>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="flex justify-end space-x-4">
                        <Button type="submit" disabled={processing}>
                            Enregistrer les modifications
                        </Button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}