import { zodResolver } from "@hookform/resolvers/zod";
import { type FC } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { IoMdSend } from "react-icons/io";
import { useRipple } from "use-ripple-hook";

import { useToast } from "@/context/toast/ToastContext";
import { ContactSchema, type ContactType, GoogleScript, TabIndexes, cn } from "@/utils";

const submitContact = async (data: ContactType): Promise<void> => {
  const { status, statusText } = await GoogleScript.postForm(import.meta.env.VITE_API_ROUTE, data);
  if (status !== 200) throw new Error(statusText);
};

const Contacts: FC = () => {
  const toast = useToast({ horizontal: "toast-start" });
  const [ripple, event] = useRipple({ timingFunction: "ease-in-out", color: "currentColor" });
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactType>({ resolver: zodResolver(ContactSchema) });

  const contactSubmit: SubmitHandler<ContactType> = async (data) => {
    try {
      await submitContact(data);
      toast.open("Message sent successfully.", "alert-success", true, 2000);
      reset();
    } catch (error) {
      toast.open((error as Error)?.message || "An error occured", "alert-error", true, 2000);
    }
  };

  return (
    <>
      <div className="hero min-h-dvh scroll-smooth snap-y snap-mandatory" id={TabIndexes[3]}>
        <div className="hero min-h-screen px-4 py-8">
          <div className="hero-content flex-col lg:flex-row-reverse w-full max-w-6xl gap-8">
            <div className="text-center lg:text-left lg:flex-1">
              <h1 className="text-4xl sm:text-5xl font-bold text-secondary text-shadow-lg transition">
                Get In Touch
              </h1>
              <p className="py-6 px-2 sm:px-6">
                Thanks for visiting my portfolio. Drop me a message, I'm always open to new
                opportunities and collaborations in tech.
              </p>
            </div>

            {/* <div className="aura"> */}
            <div className="card bg-base-100 w-full max-w-sm lg:max-w-md shrink-0 shadow-2xl rounded-2xl hover:scale-110 transition-transform">
              <div className="card-body p-4 sm:p-8">
                <form className="fieldset space-y-4" onSubmit={handleSubmit(contactSubmit)}>
                  <div>
                    <label className="floating-label" htmlFor="NameInput">
                      <span
                        className={cn(
                          "transition-colors duration-300",
                          errors.Name && "text-error text-sm ml-2",
                        )}
                      >
                        {errors.Name ? errors.Name.message : "Name"}
                      </span>
                      <input
                        type="text"
                        className={cn(
                          "validator input input-bordered w-full focus:outline-none focus:ring-0 rounded-full focus:ring-accent",
                          errors.Name && "focus:ring-error",
                        )}
                        id="NameInput"
                        {...register("Name")}
                        placeholder="Your name"
                        disabled={isSubmitting}
                        required
                      />
                    </label>
                  </div>

                  <div>
                    <label className="floating-label" htmlFor="EmailInput">
                      <span
                        className={cn(
                          "transition-colors duration-300",
                          errors.Email && "text-error text-sm ml-2",
                        )}
                      >
                        {errors.Email ? errors.Email.message : "Email"}
                      </span>
                      <input
                        type="email"
                        className={cn(
                          "validator input input-bordered w-full focus:outline-none focus:ring-0 focus:ring-accent rounded-full",
                          errors.Email && "focus:ring-error",
                        )}
                        id="EmailInput"
                        {...register("Email")}
                        placeholder="your.email@example.com"
                        disabled={isSubmitting}
                        required
                      />
                    </label>
                  </div>

                  <div>
                    <label className="label" htmlFor="MessageInput">
                      {errors.Message && (
                        <span className="text-error text-sm ml-2">{errors.Message.message}</span>
                      )}
                    </label>
                    <textarea
                      className="validator textarea textarea-bordered w-full min-h-30 focus:outline-none focus:ring-0 focus:ring-accent rounded-2xl"
                      id="MessageInput"
                      {...register("Message")}
                      placeholder="Drop a message"
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                  <div className="hover:aura text-accent rounded-full inline-block">
                    <button
                      ref={ripple}
                      type="submit"
                      disabled={isSubmitting}
                      onPointerDown={event}
                      className="btn btn-primary w-full rounded-full hover:btn-secondary"
                    >
                      {isSubmitting ? (
                        <>
                          <span className="loading loading-dots loading-md text-accent" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send message
                          <IoMdSend size={20} />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
            {/* </div> */}
          </div>
        </div>
      </div>
    </>
  );
};

export default Contacts;
