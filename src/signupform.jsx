import { useForm } from 'react-hook-form';

function SignupForm() {
    const { register, handleSubmit } = useForm();

function handleChange(data) {
    alert(`Submitted Email: ${data.email}, Password: ${data.password}`);
}

return (
    <div>
        <h1>Sign Up</h1>
        <form onSubmit={handleSubmit(handleChange)}>
            <div>
                <label>
                    Email:
                    <input type="email" placeholder="email" {...register('email', { required: "Email is required" })} />
                </label>
            </div>
            <div>
                <label>
                    Password:
                    <input type="password" placeholder="password"
                     {...register('password', { required: "Password is required" })} />
                </label>
            </div>
            <button type="submit">Sign Up</button>
        </form>
    </div>
);
}

export default SignupForm;