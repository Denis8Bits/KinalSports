
import { useForm } from 'react-hook-form'
import { useState } from 'react'
import { forgotPassword } from '../../../shared/api/auth'
import toast from 'react-hot-toast'

export const ForgotPasswordForm = ({ onSwitch }) => {

  const { register, handleSubmit, formState: { errors }, reset } = useForm()
  const [loading, setLoading] = useState(false)

  const onSubmit = async (data) => {
    try {
      setLoading(true)
      const response = await forgotPassword(data.email)
      
      if (response.data.success) {
        toast.success("Se ha enviado un enlace de recuperación a tu correo", { duration: 5000 })
        reset()
        // Opcional: cambiar a login después de 3 segundos
        setTimeout(() => {
          onSwitch()
        }, 3000)
      } else {
        toast.error(response.data.message || "Error al enviar el correo", { duration: 4000 })
      }
    } catch (error) {
      console.error("Error en forgot password:", error)
      toast.error(error.response?.data?.message || "Error al procesar la solicitud", { duration: 4000 })
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div>
        <label className="block text-sm font-medium text-gray-800 mb-1.5">
          Email
        </label>

        <input
          type="email"
          placeholder="correo@ejemplo.com"
          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          {...register("email", {
            required: "El email es obligatorio",
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: "Email no válido"
            }
          })}
        />
        {errors.email && (
          <p className="text-red-600 text-xs mt-1">
            {errors.email.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-main-blue text-white py-2 rounded-lg disabled:opacity-50 hover:opacity-90 transition-opacity font-medium"
      >
        {loading ? "Enviando..." : "Enviar Correo"}
      </button>

      <p className="text-center text-sm text-gray-600">
        ¿Recordaste tu contraseña?{" "}
        <button
          type="button"
          className="text-main-blue font-medium hover:opacity-80"
          onClick={onSwitch}
        >
          Iniciar Sesión
        </button>
      </p>
    </form>
  )
}
