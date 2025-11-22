import PageMeta from "../common/PageMeta";
import AuthLayout from "../../pages/AuthPages/AuthPageLayout";
import ResetPasswordForm from "./ResetPasswordForm";

export default function ResetPassword() {
  return (
    <>
      <PageMeta
        title="Reset Password | TailAdmin Dashboard"
        description="Create a new password"
      />
      <AuthLayout>
        <ResetPasswordForm />
      </AuthLayout>
    </>
  );
}