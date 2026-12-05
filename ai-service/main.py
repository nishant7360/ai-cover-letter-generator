from app.graph import app

initialState = {"retry_count": 10}

with open("sample_resume.txt","r",encoding="utf-8") as f:
    initialState['resume_text'] = f.read()

with open("sample_jd.txt","r",encoding="utf-8") as f:
    initialState['jd_text'] = f.read()

result = app.invoke(initialState)


print("\nFinal Result:")
print(result["final_result"])