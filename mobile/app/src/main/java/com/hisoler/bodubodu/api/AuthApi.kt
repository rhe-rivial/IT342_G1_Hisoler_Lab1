package com.hisoler.bodubodu.api

import retrofit2.Call
import retrofit2.http.Body
import retrofit2.http.Headers
import retrofit2.http.POST

interface AuthApi {

    @Headers("Content-Type: application/json")
    @POST("api/auth/login")
    fun login(@Body request: LoginRequest): Call<UserResponse>

    @Headers("Content-Type: application/json")
    @POST("api/auth/register")
    fun register(@Body request: RegisterRequest): Call<String>
}