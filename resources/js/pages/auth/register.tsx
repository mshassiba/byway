import { login } from '@/routes';
import { store } from '@/routes/register';
import { Form, Head } from '@inertiajs/react';

import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import CustomAuthLayout from '@/layouts/custom-auth-layout';

import FacebookIcon from '@/assets/facebook.svg';
import GoogleIcon from '@/assets/google.svg';
import MicrosoftIcon from '@/assets/microsoft-icon.svg';
import { FieldSeparator } from '@/components/ui/field';




function RegisterForm() {
  return (
    <>
      <Head title="Register" />

      <Form
        {...store.form()}
        resetOnSuccess={['password', 'password_confirmation']}
        disableWhileProcessing
        className="flex w-full max-w-full flex-col gap-6 px-4 sm:px-6 md:px-8"
      >
        {({ processing, errors }) => (
          <>
            {/* Name */}
            <div className="grid gap-2 w-full">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                type="text"
                required
                autoFocus
                tabIndex={1}
                autoComplete="name"
                name="name"
                placeholder="Full name"
                className="w-full"
              />
              <InputError message={errors.name} className="mt-2" />
            </div>

            {/* Email */}
            <div className="grid gap-2 w-full">
              <Label htmlFor="email">Email address</Label>
              <Input
                id="email"
                type="email"
                required
                tabIndex={2}
                autoComplete="email"
                name="email"
                placeholder="email@example.com"
                className="w-full"
              />
              <InputError message={errors.email} />
            </div>

            {/* Password */}
            <div className="grid gap-2 w-full">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                required
                tabIndex={3}
                autoComplete="new-password"
                name="password"
                placeholder="Password"
                className="w-full"
              />
              <InputError message={errors.password} />
            </div>

            {/* Password Confirmation */}
            <div className="grid gap-2 w-full">
              <Label htmlFor="password_confirmation">Confirm password</Label>
              <Input
                id="password_confirmation"
                type="password"
                required
                tabIndex={4}
                autoComplete="new-password"
                name="password_confirmation"
                placeholder="Confirm password"
                className="w-full"
              />
              <InputError message={errors.password_confirmation} />
            </div>

            {/* Submit */}
            <Button
              type="submit"
              className="mt-2 w-full"
              tabIndex={5}
              data-test="register-user-button"
            >
              {processing && <Spinner />}
              Create account
            </Button>

            <FieldSeparator>Sign In with</FieldSeparator>

            {/* Social Login Buttons */}
            <div className="mt-4 flex w-full flex-col gap-3 md:flex-row md:gap-4">
              <Button
                variant="outline"
                type="button"
                className="flex flex-1 w-full items-center justify-center gap-2"
              >
                <img src={FacebookIcon} alt="FacebookIcon" className="h-5 w-5" />
                <span className="text-blue-600">Facebook</span>
              </Button>
              <Button
                variant="outline"
                type="button"
                className="flex flex-1 w-full items-center justify-center gap-2"
              >
                <img src={GoogleIcon} alt="GoogleIcon" className="h-5 w-5" />
                <span className="text-red-600">Google</span>
              </Button>
              <Button
                variant="outline"
                type="button"
                className="flex flex-1 w-full items-center justify-center gap-2"
              >
                <img src={MicrosoftIcon} alt="MicrosoftIcon" className="h-5 w-5" />
                <span className="text-gray-800">Microsoft</span>
              </Button>
            </div>

            {/* Already have account */}
            <div className="mt-2 w-full text-center text-sm text-muted-foreground">
              Already have an account?{' '}
              <TextLink href={login()} tabIndex={6}>
                Log in
              </TextLink>
            </div>
          </>
        )}
      </Form>
    </>
  );
}


export default function Register() {
    return (
        <CustomAuthLayout
            title="Create Your Account"
            imageSrc="/assets/register_page_side_image.png"
            imageOnRight={false}
        >
            <RegisterForm />
        </CustomAuthLayout>
    );
}