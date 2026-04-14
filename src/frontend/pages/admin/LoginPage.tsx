import { BaseLayout } from '../../layouts/BaseLayout';

export const LoginPage = (props: { error?: string }) => {
    return (
        <BaseLayout title="Login Admin">
            <div class="login-wrapper">
                <div class="login-card">
                    <div class="text-center mb-4">
                         <h2>HonoCMS</h2>
                         <p class="text-muted">Sign in to your admin panel</p>
                    </div>

                    {props.error && (
                        <div class="alert alert-danger mb-4">
                            <i class="fa-solid fa-triangle-exclamation"></i> {props.error}
                        </div>
                    )}

                    <form action="/admin/login" method="post">
                        <div class="form-group">
                            <label for="email">Email</label>
                            <input type="email" id="email" name="email" class="form-control" required placeholder="admin@example.com" />
                        </div>
                        <div class="form-group">
                            <label for="password">Password</label>
                            <input type="password" id="password" name="password" class="form-control" required placeholder="••••••••" />
                        </div>
                        <button type="submit" class="btn btn-primary w-100">Sign In</button>
                    </form>
                    <div class="text-center mt-4">
                       <a href="/" class="text-muted"><small>&larr; Back to website</small></a>
                    </div>
                </div>
            </div>
        </BaseLayout>
    )
}
