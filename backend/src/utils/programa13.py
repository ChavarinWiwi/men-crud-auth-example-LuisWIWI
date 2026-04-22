#Autor: Edgar eduardo de la rosa
#programa13
nombre=input("ingresa el nombre del alumno:")
eval1=int(input("ingresa la primera evaluacion:"))
eval2=int(input("ingresa le segunda evaluacion:"))
promedio= (eval1+eval2)/2#hay que dividir  entre 2 porque son dos evaluaciones
if  promedio>=60:
    print("Aprobo")
else:
    print("Reprobo")
print("El nombre del alumno es :" , nombre)
print("El promedio del alumno es:" , promedio)