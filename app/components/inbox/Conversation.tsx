

const Conversation = () => {
  return (
    <div className="px-6 py-4 cursor-pointer border border-gray-300 shadow-lg rounded-xl mb-2">
            <p className="mb-6 text-xl">Sender Name</p>

            <p 
                // onClick={() => router.push(`/inbox/${conversation.id}`)}
                className="text-airbnb-dark"
            >
                Go to conversation
            </p>
        </div>
  )
}

export default Conversation