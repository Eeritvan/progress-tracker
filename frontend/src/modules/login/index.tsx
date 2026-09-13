import { createForm } from "@tanstack/solid-form";
import { login } from "./api";
import { useUserContext } from "../../lib/context/auth";
import SecureInput from "../../lib/components/SecureInput";
import OTP from "../../lib/components/OTP";

const Login = () => {
	const { user, setUser } = useUserContext();
	console.log("user", user());
	// TODO: controlled vs uncontroller input performance?

	const form = createForm(() => ({
		defaultValues: {
			name: "",
			password: "",
		},
		onSubmit: async ({ value }) => {
		  // console.log(value)
			// should this be a mutation?
			const resp = await login(value);
			setUser({ id: resp.id, name: resp.name });
		},
	}));

	return (
		<div>
			<form
				method="post"
				onSubmit={(e) => {
					e.preventDefault();
					e.stopPropagation();
					form.handleSubmit();
				}}
			>
				<form.Field
					name="name"
					children={(field) => (
						<input
    				  class="w-64 h-20"
							placeholder="name"
							name={field().name}
							value={field().state.value}
							onBlur={field().handleBlur}
							onInput={(e) => field().handleChange(e.target.value)}
						/>
					)}
				/>
				<form.Field
					name="password"
					children={(field) => (
						<SecureInput
						  class="w-64 h-20"
							placeholder="password"
							name={field().name}
							value={field().state.value}
							onBlur={field().handleBlur}
							onInput={(v) => field().handleChange(v)}
						/>
					)}
				/>
				<button>login</button>
			</form>
			<br />
			<br />
			<br />
			<br />
			<br />
			<OTP />
		</div>
	);
};

export default Login;
