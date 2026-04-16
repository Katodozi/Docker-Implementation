from rest_framework.decorators import api_view
from rest_framework.response import Response
from .mongo import collection
from bson import ObjectId

# CREATE NOTE
@api_view(['POST'])
def create_note(request):
    data = request.data
    note = {"text": data.get("text")}
    result = collection.insert_one(note)
    return Response({"id": str(result.inserted_id)})

# GET NOTES
@api_view(['GET'])
def get_notes(request):
    notes = []
    for note in collection.find():
        notes.append({
            "id": str(note["_id"]),
            "text": note["text"]
        })
    return Response(notes)

# DELETE NOTE
@api_view(['DELETE'])
def delete_note(request, id):
    collection.delete_one({"_id": ObjectId(id)})
    return Response({"message": "Deleted"})