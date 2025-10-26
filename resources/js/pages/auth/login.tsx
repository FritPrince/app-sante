import { Head, useForm } from '@inertiajs/react';
import { HeartPulse, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { FormEventHandler } from 'react';

import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AuthLayout from '@/layouts/auth-layout';

type LoginForm = {
  email: string;
  password: string;
  remember: boolean;
};

interface LoginProps {
  status?: string;
  canResetPassword: boolean;
}

export default function Login({ status, canResetPassword }: LoginProps) {
  const { data, setData, post, processing, errors, reset } = useForm<Required<LoginForm>>({
    email: '',
    password: '',
    remember: false,
  });

  const submit: FormEventHandler = (e) => {
    e.preventDefault();
    post(route('login'), {
      onFinish: () => reset('password'),
    });
  };

  return (
    <AuthLayout>
      <Head title="Connexion" />

      <div className="min-h-screen bg-gradient-to-br from-[#f8fafc] via-[#f0f9ff] to-[#e0f2fe] dark:from-gray-900 dark:via-gray-800 dark:to-gray-700">
        <div className="flex min-h-screen items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-md"
          >
            {/* En-tête */}
            <div className="mb-10 text-center">
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5 }}
                className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 shadow-lg"
              >
                <HeartPulse className="h-8 w-8 text-white" strokeWidth={2.5} />
              </motion.div>
              <motion.h1 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="mt-6 text-3xl font-bold text-gray-900 dark:text-white"
              >
                CareSync
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="mt-2 text-sm text-gray-600 dark:text-gray-300"
              >
                Votre plateforme médicale sécurisée
              </motion.p>
            </div>

            {/* Carte de formulaire */}
            <Card className="overflow-hidden border-0 shadow-xl dark:border dark:border-gray-700">
              <div className="h-1.5 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500" />
              <CardContent className="pt-8">
                {status && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mb-6 rounded-lg bg-green-50 p-3 text-center text-sm font-medium text-green-600 dark:bg-green-900/20"
                  >
                    {status}
                  </motion.div>
                )}

                <form onSubmit={submit} className="space-y-6">
                  <div className="space-y-3">
                    <Label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Adresse email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="exemple@domain.com"
                      value={data.email}
                      onChange={(e) => setData('email', e.target.value)}
                      className="h-11 rounded-lg border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                    />
                    <InputError message={errors.email} />
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="password" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Mot de passe
                      </Label>
                      {canResetPassword && (
                        <TextLink
                          href={route('password.request')}
                          className="text-xs font-medium text-blue-600 hover:text-blue-500 dark:text-blue-400"
                        >
                          Mot de passe oublié ?
                        </TextLink>
                      )}
                    </div>
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      value={data.password}
                      onChange={(e) => setData('password', e.target.value)}
                      className="h-11 rounded-lg border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                    />
                    <InputError message={errors.password} />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="remember"
                        checked={data.remember}
                        onCheckedChange={(checked) => setData('remember', Boolean(checked))}
                        className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:ring-offset-gray-800"
                      />
                      <Label htmlFor="remember" className="text-sm text-gray-600 dark:text-gray-300">
                        Se souvenir de moi
                      </Label>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="w-full rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 py-3 text-sm font-medium text-white shadow-md transition-all hover:from-blue-500 hover:to-indigo-500 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
                    disabled={processing}
                  >
                    {processing ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Connexion en cours...
                      </>
                    ) : (
                      'Se connecter'
                    )}
                  </Button>
                </form>

                <div className="mt-8">
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-300 dark:border-gray-600" />
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="bg-white px-2 text-gray-500 dark:bg-gray-800 dark:text-gray-400">
                        Nouveau sur CareSync ?
                      </span>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    className="mt-6 w-full border-gray-300 py-3 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600 dark:focus:ring-offset-gray-800"
                    asChild
                  >
                    <TextLink href={route('register')}>
                      Créer un compte
                    </TextLink>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-8 text-center text-xs text-gray-500 dark:text-gray-400"
            >
              © {new Date().getFullYear()} CareSync. Tous droits réservés.
            </motion.p>
          </motion.div>
        </div>
      </div>
    </AuthLayout>
  );
}