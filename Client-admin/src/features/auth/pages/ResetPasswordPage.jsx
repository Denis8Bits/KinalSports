import { useSearchParams, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useState } from 'react'
import { resetPassword } from '../../../shared/api/auth'
import toast from 'react-hot-toast'

export const ResetPasswordPage = () => {
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()
    const [loading, setLoading] = useState(false)
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)

    const token = searchParams.get('token')

    const { register, handleSubmit, formState: { errors }, watch } = useForm()
    const newPassword = watch('newPassword')

    // Si no hay token, mostrar error
    if (!token) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
                <div className="w-full max-w-md bg-white rounded-xl shadow-lg border border-gray-200 p-6">
                    <div className="flex justify-center mb-6">
                        <img
                            src="/src/assets/img/kinal_sports.png"
                            alt="Kinal Sports"
                            className="h-20 w-auto"
                        />
                    </div>
                    <div className="text-center">
                        <h1 className="text-2xl font-bold text-red-600 mb-2">Error</h1>
                        <p className="text-gray-600 mb-4">Token de recuperación inválido o expirado</p>
                        <button
                            onClick={() => navigate('/auth')}
                            className="bg-main-blue text-white px-4 py-2 rounded-lg hover:opacity-90"
                        >
                            Volver al Login
                        </button>
                    </div>
                </div>
            </div>
        )
    }

    const onSubmit = async (data) => {
        try {
            setLoading(true)
            const response = await resetPassword(token, data.newPassword)

            if (response.data.success) {
                toast.success("Contraseña actualizada exitosamente", { duration: 4000 })
                // Redirigir al login después de 2 segundos
                setTimeout(() => {
                    navigate('/auth')
                }, 2000)
            } else {
                toast.error(response.data.message || "Error al actualizar contraseña", { duration: 4000 })
            }
        } catch (error) {
            console.error("Error en reset password:", error)
            const errorMessage = error.response?.data?.message || "Error al procesar la solicitud"
            
            // Si el token es inválido o expiró
            if (error.response?.status === 401 || errorMessage.includes('expirado') || errorMessage.includes('inválido')) {
                toast.error("El enlace de recuperación ha expirado. Por favor, solicita uno nuevo.", { duration: 5000 })
                setTimeout(() => {
                    navigate('/auth')
                }, 3000)
            } else {
                toast.error(errorMessage, { duration: 4000 })
            }
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
            <div className="w-full max-w-xl bg-white rounded-xl shadow-lg border border-gray-200 p-6 md:p-10">
                <div className="flex justify-center mb-6">
                    <img
                        src="/src/assets/img/kinal_sports.png"
                        alt="Kinal Sports"
                        className="h-20 w-auto"
                    />
                </div>

                <div className="text-center mb-8">
                    <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
                        Restablecer Contraseña
                    </h1>
                    <p className="text-gray-600 text-base">
                        Ingresa tu nueva contraseña
                    </p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    {/* Nueva Contraseña */}
                    <div>
                        <label htmlFor="newPassword" className="block text-sm font-medium text-gray-800 mb-1.5">
                            Nueva Contraseña
                        </label>
                        <div className="relative">
                            <input
                                id="newPassword"
                                type={showPassword ? "text" : "password"}
                                placeholder="••••••••"
                                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent pr-10"
                                {...register("newPassword", {
                                    required: "La nueva contraseña es obligatoria",
                                    minLength: {
                                        value: 8,
                                        message: "La contraseña debe tener al menos 8 caracteres"
                                    }
                                })}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-2.5 text-gray-600 hover:text-gray-900"
                            >
                                {showPassword ? "🙈" : "👁️"}
                            </button>
                        </div>
                        {errors.newPassword && (
                            <p className="text-red-600 text-xs mt-1">
                                {errors.newPassword.message}
                            </p>
                        )}
                    </div>

                    {/* Confirmar Contraseña */}
                    <div>
                        <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-800 mb-1.5">
                            Confirmar Contraseña
                        </label>
                        <div className="relative">
                            <input
                                id="confirmPassword"
                                type={showConfirmPassword ? "text" : "password"}
                                placeholder="••••••••"
                                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent pr-10"
                                {...register("confirmPassword", {
                                    required: "Debes confirmar la contraseña",
                                    validate: value => value === newPassword || "Las contraseñas no coinciden"
                                })}
                            />
                            <button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className="absolute right-3 top-2.5 text-gray-600 hover:text-gray-900"
                            >
                                {showConfirmPassword ? "🙈" : "👁️"}
                            </button>
                        </div>
                        {errors.confirmPassword && (
                            <p className="text-red-600 text-xs mt-1">
                                {errors.confirmPassword.message}
                            </p>
                        )}
                    </div>

                    {/* Botón Submit */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-main-blue text-white py-2 rounded-lg disabled:opacity-50 hover:opacity-90 transition-opacity font-medium mt-6"
                    >
                        {loading ? "Actualizando..." : "Actualizar Contraseña"}
                    </button>

                    {/* Link para volver al login */}
                    <p className="text-center text-sm text-gray-600 mt-4">
                        ¿Quieres volver?{" "}
                        <button
                            type="button"
                            onClick={() => navigate('/auth')}
                            className="text-main-blue font-medium hover:opacity-80"
                        >
                            Iniciar Sesión
                        </button>
                    </p>
                </form>
            </div>
        </div>
    )
}
