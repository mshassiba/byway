import FacebookIcon from '@/assets/facebook.svg';
import GoogleIcon from '@/assets/google.svg';
import MicrosoftIcon from '@/assets/microsoft-icon.svg';
import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { FieldSeparator } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import CustomAuthLayout from '@/layouts/custom-auth-layout';
import { register } from '@/routes';
import { store } from '@/routes/login';
import { request } from '@/routes/password';
import { ArrowRight } from 'lucide-react';
import React from 'react';

import { Form, Head } from '@inertiajs/react';

interface LoginProps {
    status?: string;
    canResetPassword?: boolean;
    canRegister?: boolean;
    onSubmit?: (e: React.FormEvent<HTMLFormElement>) => void;
}

function LoginForm({ status, canResetPassword, canRegister }: LoginProps) {
    return (
        <>
            <Head title="Sign in" />

            <Form
                {...store.form()}
                resetOnSuccess={['password']}
                className="flex w-full max-w-full flex-col gap-6 px-4 sm:px-6 md:px-8"
            >
                {({ processing, errors }) => (
                    <>
                        {/* Status Message */}
                        {status && (
                            <div className="mb-4 w-full text-center text-sm font-medium text-green-600">
                                {status}
                            </div>
                        )}

                        {/* Email */}
                        <div className="grid w-full gap-2">
                            <Label htmlFor="email">Email address</Label>
                            <Input
                                id="email"
                                type="email"
                                name="email"
                                required
                                autoFocus
                                tabIndex={1}
                                autoComplete="email"
                                placeholder="email@example.com"
                                className="w-full"
                            />
                            <InputError message={errors.email} />
                        </div>

                        {/* Password */}
                        <div className="grid w-full gap-2">
                            <div className="flex w-full items-center">
                                <Label htmlFor="password">Password</Label>
                                {canResetPassword && (
                                    <TextLink
                                        href={request()}
                                        className="ml-auto text-sm"
                                        tabIndex={5}
                                    >
                                        Forgot password?
                                    </TextLink>
                                )}
                            </div>
                            <Input
                                id="password"
                                type="password"
                                name="password"
                                required
                                tabIndex={2}
                                autoComplete="current-password"
                                placeholder="Password"
                                className="w-full"
                            />
                            <InputError message={errors.password} />
                        </div>

                        {/* Remember Me */}
                        {/* <div className="flex items-center space-x-3">
              <Checkbox id="remember" name="remember" tabIndex={3} />
              <Label htmlFor="remember">Remember me</Label>
            </div> */}

                        {/* Submit */}
                        <Button
                            type="submit"
                            className="mt-4 w-full"
                            tabIndex={4}
                            disabled={processing}
                            data-test="login-button"
                        >
                            {processing && <Spinner />}
                            Sign In
                            <ArrowRight className="ml-2 inline-block h-5 w-5" />
                        </Button>
                        <FieldSeparator>Sign In with</FieldSeparator>

                        {/* Social Login Buttons */}
                        <div className="mt-4 flex w-full flex-col gap-3 md:flex-row md:gap-4">
                            <Button
                                variant="outline"
                                type="button"
                                className="flex w-full flex-1 items-center justify-center gap-2"
                            >
                                <img
                                    src={FacebookIcon}
                                    alt="FacebookIcon"
                                    className="h-5 w-5"
                                />
                                <span className="text-blue-600">Facebook</span>
                            </Button>
                            <Button
                                variant="outline"
                                type="button"
                                className="flex w-full flex-1 items-center justify-center gap-2"
                            >
                                <img
                                    src={GoogleIcon}
                                    alt="GoogleIcon"
                                    className="h-5 w-5"
                                />
                                <span className="text-red-600">Google</span>
                            </Button>
                            <Button
                                variant="outline"
                                type="button"
                                className="flex w-full flex-1 items-center justify-center gap-2"
                            >
                                <img
                                    src={MicrosoftIcon}
                                    alt="MicrosoftIcon"
                                    className="h-5 w-5"
                                />
                                <span className="text-gray-800">Microsoft</span>
                            </Button>
                        </div>

                        {/* Register Link */}
                        {canRegister && (
                            <div className="mt-2 w-full text-center text-sm text-muted-foreground">
                                Don't have an account?{' '}
                                <TextLink href={register()} tabIndex={5}>
                                    Sign up
                                </TextLink>
                            </div>
                        )}
                    </>
                )}
            </Form>
        </>
    );
}

export default function Login(props: LoginProps) {
    return (
        <CustomAuthLayout
            title="Sign in to your account"
            imageSrc="/assets/login_page_side_image.png"
            imageOnRight={true}
        >
            <LoginForm {...props} />
        </CustomAuthLayout>
    );
}
