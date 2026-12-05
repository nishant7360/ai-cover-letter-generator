from langgraph.graph import StateGraph,START,END
from .state import ApplicationState
from .nodes import resume_analysis,job_description_analysis,profile_matching,contextual_matching,cover_letter_generation,quality_review,prepare_final_result

graph = StateGraph(ApplicationState)

def check_review(state: ApplicationState):
    if state["approved"]:
        return "end"

    if state["retry_count"] < 2:
        return "retry"

    return "end"

def increment_retry(state: ApplicationState):
    return {
        "retry_count": state["retry_count"] + 1
    }

graph.add_node("resume_analysis",resume_analysis)
graph.add_node("job_description_analysis",job_description_analysis)
graph.add_node("profile_matching",profile_matching)
graph.add_node("contextual_matching",contextual_matching)
graph.add_node("cover_letter_generation",cover_letter_generation)
graph.add_node("quality_review",quality_review)
graph.add_node("increment_retry", increment_retry)
graph.add_node("prepare_final_result", prepare_final_result)

graph.add_edge(START,"resume_analysis")
graph.add_edge(START,"job_description_analysis")
graph.add_edge("resume_analysis","profile_matching")
graph.add_edge("job_description_analysis","profile_matching")
graph.add_edge("profile_matching","contextual_matching")
graph.add_edge("contextual_matching", "cover_letter_generation")
graph.add_edge("cover_letter_generation","quality_review")
graph.add_conditional_edges(
    "quality_review",
    check_review,
    {
        "end": "prepare_final_result",
        "retry": "increment_retry"
    }
)

graph.add_edge("increment_retry", "cover_letter_generation")
graph.add_edge("prepare_final_result", END)

app = graph.compile()